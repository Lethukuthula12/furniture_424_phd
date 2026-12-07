import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Utility function to format price in ZAR with commas
import { formatPrice } from '../lib/money';
import { createCheckout } from '../lib/api';

const CartSidebar = ({ isOpen, onClose, cart, onUpdateCart, onRemoveFromCart }) => {
  const containerRef = useRef(null);
  const openerRef = useRef(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Hand the cart to Shopify's hosted checkout (payment, VAT, shipping are handled there).
  const handleCheckout = async () => {
    if (cart.length === 0 || checkingOut) return;
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const checkoutUrl = await createCheckout(cart);
      window.location.assign(checkoutUrl);
    } catch (e) {
      console.error('Checkout failed:', e);
      setCheckoutError('We couldn’t start checkout. Please try again in a moment.');
      setCheckingOut(false);
    }
  };

  // Remember opener (focused element) when opening
  useEffect(() => {
    if (isOpen) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    } else if (openerRef.current) {
      // restore focus to opener when closed
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, [isOpen]);

  // Focus trap & Escape handling
  useEffect(() => {
    if (!isOpen) return;
    const container = containerRef.current;
    if (!container) return;

    const focusableSelectors = [
      'a[href]','button:not([disabled])','textarea:not([disabled])','input[type="text"]:not([disabled])','input[type="email"]:not([disabled])','select:not([disabled])','[tabindex]:not([tabindex="-1"])'
    ];
    const getFocusable = () => Array.from(container.querySelectorAll(focusableSelectors.join(',')));

    // set initial focus
    const focusables = getFocusable();
    if (focusables.length) {
      (focusables[0] instanceof HTMLElement) && focusables[0].focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const list = getFocusable();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

  container.addEventListener('keydown', handleKeyDown);
  return () => container.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 overflow-y-auto ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      role="dialog"
      aria-label="Shopping cart"
      aria-modal="true"
      ref={containerRef}
    >
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Your Cart</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" aria-label="Close cart">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {cart.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <i className="fas fa-shopping-cart text-4xl mb-4" aria-hidden="true"></i>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => {
              const itemKey = item.variantKey || item.id;
              return (
                <div key={itemKey} className="flex border-b border-gray-200 pb-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-sm overflow-hidden mr-4">
                    <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="grow">
                    <h4 className="font-medium">{item.name}</h4>
                    {/* Display variants if available */}
                    {(item.selectedColor || item.selectedSize) && (
                      <div className="text-xs text-gray-500 mt-1">
                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                        {item.selectedColor && item.selectedSize && <span> • </span>}
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                      </div>
                    )}
                    <p className="text-gray-600">{formatPrice(item.price)}</p>
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => onUpdateCart(itemKey, item.quantity - 1)}
                        className="text-gray-500 hover:text-gray-700 mr-2"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <i className="fas fa-minus text-xs"></i>
                      </button>
                      <span className="quantity" aria-live="polite">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCart(itemKey, item.quantity + 1)}
                        className="text-gray-500 hover:text-gray-700 ml-2"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <i className="fas fa-plus text-xs"></i>
                      </button>
                      <button
                        onClick={() => onRemoveFromCart(itemKey)}
                        className="text-red-500 hover:text-red-700 ml-auto"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-semibold" aria-live="polite" aria-atomic="true">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Shipping</span>
                <span className="font-semibold">Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span aria-live="polite" aria-atomic="true">{formatPrice(subtotal)}</span>
              </div>
            </div>

            {checkoutError && (
              <p className="text-sm text-red-600 mb-3" role="alert">{checkoutError}</p>
            )}
            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              aria-busy={checkingOut}
              className="w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-60 disabled:cursor-wait text-ink py-3 rounded-md font-medium mb-4 transition-colors"
            >
              {checkingOut ? 'Redirecting to secure checkout…' : 'Checkout'}
            </button>
          </>
        )}

        <Link to="/shop" onClick={onClose} className="block text-center text-gold-700 hover:text-gold-800 font-medium">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartSidebar;
