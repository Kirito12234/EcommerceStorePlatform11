import { useState } from 'react'
import StarRating from './StarRating.jsx'

function ReviewForm({ onSubmit, isSubmitting = false }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!rating) {
      setError('Please select a star rating.')
      return
    }
    if (!comment.trim()) {
      setError('Please write a short review.')
      return
    }

    const result = await onSubmit?.({ rating, comment: comment.trim() })
    if (result?.success !== false) {
      setRating(0)
      setComment('')
    }
  }

  return (
    <form className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft" onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold">Write a review</h3>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-black/60">Your rating</span>
        <StarRating interactive onChange={setRating} rating={rating} size="h-6 w-6" />
      </div>

      <textarea
        className="mt-4 min-h-[110px] w-full resize-none border border-black/15 bg-[#f5f5f5] px-4 py-3 text-sm text-black outline-none transition focus:border-brand"
        onChange={(event) => setComment(event.target.value)}
        placeholder="Share your experience with this product..."
        value={comment}
      />

      {error ? <p className="mt-2 text-sm text-brand">{error}</p> : null}

      <button
        className="mt-4 inline-flex items-center justify-center bg-brand px-8 py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  )
}

export default ReviewForm
