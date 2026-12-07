import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getProductBySlug } from '../lib/api';

// Utility function to format price in ZAR with commas
import { formatPrice } from '../lib/money';
import { policies } from '../lib/business';

const ProductPage = ({ products, onAddToCart }) => {
  const { slug } = useParams();
  const slugOrId = slug;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const [product, setProduct] = useState(() => products.find(p => p.slug === slugOrId || p.id === Number(slugOrId)));
  const [loading, setLoading] = useState(!product);
  const [error, setError] = useState(null);

  React.useEffect(() => {
    let mounted = true;
  const existing = products.find(p => p.slug === slugOrId || p.id === Number(slugOrId));
    if (existing) {
      setProduct(existing);
      setLoading(false);
      return;
    }
    (async () => {
      try {
        // Try by slug first, then numeric id fallback
        const data = isNaN(Number(slugOrId))
          ? await getProductBySlug(slugOrId)
          : await getProductById(Number(slugOrId));
        if (mounted) setProduct(data);
      } catch (e) {
        setError(e?.message || 'Failed to load product');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [slugOrId, products]);

  // Initialize selected variants when product loads
  React.useEffect(() => {
    if (product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
    }
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-3/4 max-w-3xl">
          <div className="h-8 bg-gray-200 animate-pulse rounded-sm mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-200 animate-pulse rounded-sm" />
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 animate-pulse rounded-sm w-2/3" />
              <div className="h-6 bg-gray-200 animate-pulse rounded-sm w-1/2" />
              <div className="h-10 bg-gray-200 animate-pulse rounded-sm w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <Link to="/shop" className="text-gold-700 hover:text-gold-800">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  // Size-based pricing logic (explicit per-size pricing if provided)
  const getSizePricing = (size) => {
    const base = { price: product.price || 0, originalPrice: product.originalPrice || null };
    if (!size || !product?.sizePricing) return base;
    const entry = product.sizePricing[size];
    if (!entry) return base;
    return { price: entry.price ?? base.price, originalPrice: entry.originalPrice ?? base.originalPrice };
  };

  const { price: computedPrice, originalPrice: computedOriginalPrice } = getSizePricing(selectedSize);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<i key={i} className="fas fa-star text-gold-500"></i>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<i key={i} className="fas fa-star-half-alt text-gold-500"></i>);
      } else {
        stars.push(<i key={i} className="far fa-star text-gray-300"></i>);
      }
    }
    return stars;
  };

  const handleAddToCart = () => {
    const productWithVariants = {
      ...product,
  price: computedPrice,
      selectedColor: selectedColor?.name,
      selectedSize: selectedSize,
      variantKey: `${product.id}-${selectedColor?.name || 'default'}-${selectedSize || 'default'}` // Unique key for cart item
    };
    
    for (let i = 0; i < quantity; i++) {
      onAddToCart(productWithVariants);
    }
  };

  // Create product images - use selected color image if available
  const productImages = [
    selectedColor?.image || product.image,
    product.image,
    product.image
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-gold-700">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to="/shop" className="text-gray-500 hover:text-gold-700">Shop</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-800">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-gold-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex space-x-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-600">({product.reviews || 0} reviews)</span>
              </div>

              {/* Price */}
              <div className="text-3xl font-bold text-gold-700 mb-2">
                {formatPrice(computedPrice)}
              </div>
              {computedOriginalPrice && (
                <div className="text-lg text-gray-500 line-through mb-6">
                  {formatPrice(computedOriginalPrice)}
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                This premium piece combines exceptional craftsmanship with modern design sensibilities. 
                Made from high-quality materials and built to last, it's the perfect addition to any home 
                looking to elevate their living space with style and functionality.
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Features</h3>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  Premium quality materials
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  Expert craftsmanship
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  Modern design aesthetic
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  Durable construction
                </li>
              </ul>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Color</h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedColor(color);
                        setSelectedImage(0); // Reset to first image when color changes
                      }}
                      className={`flex items-center space-x-3 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                        selectedColor?.name === color.name
                          ? 'border-gold-500 bg-gold-50 text-gold-800'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <div 
                        className="w-6 h-6 rounded-full border-2 border-gray-300"
                        style={{ backgroundColor: color.value }}
                      ></div>
                      <span className="font-medium">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Size</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 font-medium transition-all duration-200 ${
                        selectedSize === size
                          ? 'border-gold-500 bg-gold-50 text-gold-800'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="border-t pt-6">
              <div className="flex items-center space-x-4 mb-6">
                <label className="text-gray-700 font-medium">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    <i className="fas fa-minus"></i>
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gold-500 hover:bg-gold-600 text-ink px-8 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105 shadow-lg"
                >
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Add to Cart
                </button>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg transition-colors">
                  <i className="fas fa-heart"></i>
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-6 space-y-3 text-sm text-gray-600">
              <div className="flex items-center">
                <i className="fas fa-truck mr-3 text-gold-700" aria-hidden="true"></i>
                {policies.deliveryShort}
              </div>
              <div className="flex items-center">
                <i className="fas fa-undo mr-3 text-gold-700" aria-hidden="true"></i>
                {policies.returnsShort}
              </div>
              <div className="flex items-center">
                <i className="fas fa-tools mr-3 text-gold-700" aria-hidden="true"></i>
                {policies.assemblyShort}
              </div>
              <div className="flex items-center">
                <i className="fas fa-shield-alt mr-3 text-gold-700" aria-hidden="true"></i>
                {policies.warrantyShort}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products
              .filter(p => p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">{relatedProduct.name}</h3>
                    <p className="text-gold-700 font-bold">{formatPrice(relatedProduct.price)}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
