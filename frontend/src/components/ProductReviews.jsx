import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { createReview, getProductReviews } from '../api/api.js'
import { useAuth } from '../hooks/useAuth.jsx'
import ReviewForm from './ReviewForm.jsx'
import ReviewList from './ReviewList.jsx'
import StarRating from './StarRating.jsx'

function ProductReviews({ productId }) {
  const { isAuthenticated } = useAuth()
  const [reviews, setReviews] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadReviews = useCallback(async () => {
    if (!productId) return
    try {
      const data = await getProductReviews(productId)
      setReviews(Array.isArray(data) ? data : [])
    } catch {
      setReviews([])
    }
  }, [productId])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      if (!productId) return
      try {
        const data = await getProductReviews(productId)
        if (isMounted) setReviews(Array.isArray(data) ? data : [])
      } catch {
        if (isMounted) setReviews([])
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [productId])

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0
    const total = reviews.reduce((sum, review) => sum + (review.rating || 0), 0)
    return Number((total / reviews.length).toFixed(1))
  }, [reviews])

  const handleSubmit = async ({ rating, comment }) => {
    setIsSubmitting(true)
    try {
      await createReview(productId, { rating, comment })
      toast.success('Thanks! Your review has been posted.')
      await loadReviews()
      return { success: true }
    } catch {
      // The API client already shows an error toast.
      return { success: false }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="pt-20">
      <div className="flex items-center gap-4">
        <span className="inline-block h-10 w-5 bg-brand" />
        <p className="text-sm font-semibold text-brand">Reviews &amp; Ratings</p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[320px,1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-6 text-center shadow-soft">
            <p className="text-4xl font-semibold">{averageRating || '0.0'}</p>
            <div className="mt-2 flex justify-center">
              <StarRating rating={averageRating} />
            </div>
            <p className="mt-2 text-sm text-black/55">
              Based on {reviews.length} review{reviews.length === 1 ? '' : 's'}
            </p>
          </div>

          {productId ? (
            isAuthenticated ? (
              <ReviewForm isSubmitting={isSubmitting} onSubmit={handleSubmit} />
            ) : (
              <p className="rounded-2xl border border-black/10 bg-[#fcfcfc] px-5 py-6 text-sm text-black/60">
                Please{' '}
                <Link className="font-medium text-brand" to="/login">
                  log in
                </Link>{' '}
                to write a review.
              </p>
            )
          ) : null}
        </div>

        <div>
          <ReviewList reviews={reviews} />
        </div>
      </div>
    </section>
  )
}

export default ProductReviews
