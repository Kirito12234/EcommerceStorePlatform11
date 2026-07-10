import StarRating from './StarRating.jsx'
import { formatDate } from '../utils/formatters.js'

function ReviewList({ reviews = [] }) {
  if (!reviews.length) {
    return (
      <p className="rounded-2xl border border-dashed border-black/15 bg-[#fcfcfc] px-5 py-8 text-center text-sm text-black/55">
        No reviews yet. Be the first to review this product.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => {
        const reviewerName = review.userId?.name || 'Verified Buyer'
        const initial = reviewerName.trim().charAt(0).toUpperCase()

        return (
          <article className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft" key={review._id}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                  {initial}
                </span>
                <div>
                  <p className="text-sm font-medium text-black">{reviewerName}</p>
                  {review.createdAt ? (
                    <p className="text-xs text-black/45">{formatDate(review.createdAt)}</p>
                  ) : null}
                </div>
              </div>
              <StarRating rating={review.rating} size="h-4 w-4" />
            </div>
            {review.comment ? (
              <p className="mt-3 text-sm leading-6 text-black/70">{review.comment}</p>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}

export default ReviewList
