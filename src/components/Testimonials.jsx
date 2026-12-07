import React, { useState } from 'react';
import StarRating from './StarRating';
import { testimonials } from '../lib/testimonials';
import { business } from '../lib/business';

const YOUTUBE_ID = /^[\w-]{11}$/;

// Shows the video's thumbnail and only loads YouTube when the customer taps play,
// which keeps the page light on mobile data.
const VideoClip = ({ id, portrait, title }) => {
  const [playing, setPlaying] = useState(false);
  if (!YOUTUBE_ID.test(id || '')) return null;
  const frame = portrait ? 'aspect-[9/16] max-h-[28rem] mx-auto' : 'aspect-video';

  return (
    <div className={`relative w-full overflow-hidden rounded-md bg-ink ${frame}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 w-full h-full"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-gold-500 text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <i className="fas fa-play text-xl ml-1" aria-hidden="true"></i>
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

const Card = ({ item }) => {
  const who = [item.name, item.area].filter(Boolean).join(', ');
  const label = `Customer testimonial from ${who || 'a customer'}`;

  return (
    <figure className="bg-white p-6 rounded-lg shadow-md flex flex-col">
      {item.type === 'video' && (
        <div className="mb-4">
          <VideoClip id={item.youtubeId} portrait={item.portrait} title={label} />
        </div>
      )}

      {item.type === 'audio' && item.src && (
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">
            <i className="fas fa-microphone text-gold-600 mr-2" aria-hidden="true"></i>
            Voice note
          </p>
          <audio controls preload="none" src={item.src} className="w-full" aria-label={label}>
            Your browser can’t play this voice note.
          </audio>
        </div>
      )}

      {item.type === 'google' && Number(item.rating) > 0 && (
        <div className="flex items-center mb-3">
          <StarRating rating={item.rating} className="mr-2" />
          <span className="text-gray-500 text-sm">{item.rating}/5</span>
        </div>
      )}

      {item.quote && (
        <blockquote className="text-gray-700 mb-4 flex-1">“{item.quote}”</blockquote>
      )}

      <figcaption className="mt-auto">
        {who && <p className="font-semibold">{who}</p>}
        <p className="text-gray-500 text-sm">
          {item.type === 'google' && (
            <>
              <i className="fab fa-google mr-1" aria-hidden="true"></i>
              Google review
            </>
          )}
          {item.type !== 'google' && item.product && `Bought: ${item.product}`}
        </p>
      </figcaption>
    </figure>
  );
};

const Testimonials = () => {
  const { googleReviewsUrl, googleWriteReviewUrl } = business;
  if (testimonials.length === 0 && !googleReviewsUrl && !googleWriteReviewUrl) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>

        {testimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {testimonials.map((item, index) => (
              <Card key={item.youtubeId || item.src || `${item.name}-${index}`} item={item} />
            ))}
          </div>
        )}

        {(googleReviewsUrl || googleWriteReviewUrl) && (
          <div className="mt-10 flex flex-wrap gap-4">
            {googleReviewsUrl && (
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-ink text-white px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                <i className="fab fa-google mr-2" aria-hidden="true"></i>
                Read our reviews on Google
              </a>
            )}
            {googleWriteReviewUrl && (
              <a
                href={googleWriteReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gold-500 text-ink px-6 py-3 rounded-md font-medium hover:bg-gold-600 transition-colors"
              >
                <i className="fas fa-pen mr-2" aria-hidden="true"></i>
                Bought from us? Leave a review
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
