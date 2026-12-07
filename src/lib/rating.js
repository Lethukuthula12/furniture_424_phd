// A product shows stars only when it has real reviews: both an average rating
// and a review count, set on the product in Shopify (custom.rating /
// custom.review_count). New products have neither, so they show no stars.
export const hasRating = (product) =>
  Number(product?.rating) > 0 && Number(product?.reviews) > 0;
