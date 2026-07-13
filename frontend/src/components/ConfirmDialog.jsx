import { AlertTriangle } from 'lucide-react'

function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4">
      <div className="w-full max-w-md bg-white p-8 shadow-panel">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-semibold">{title}</h2>
        </div>

        <p className="mt-4 text-sm leading-7 text-black/60">{message}</p>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button
            className="border border-black/15 px-5 py-3 text-sm font-medium transition hover:border-black disabled:opacity-50"
            disabled={loading}
            onClick={onCancel}
            type="button"
          >
            {cancelLabel}
          </button>
          <button
            className="bg-brand px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-50"
            disabled={loading}
            onClick={onConfirm}
            type="button"
          >
            {loading ? 'Working...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
