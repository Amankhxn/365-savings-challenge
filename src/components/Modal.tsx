import { useEffect, useId, useRef, type ReactNode } from 'react'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

/** Native <dialog>: focus trapping and Esc-to-close come for free. */
export default function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
  }, [])

  // Start on the safe choice so a stray Enter doesn't confirm anything.
  // Re-runs when the title changes (i.e. the dialog moves to its next step).
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
  }, [title])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // detail > 1 is the tail of a double-click, e.g. after the dialog changed size.
      onClick={(e) => e.target === e.currentTarget && e.detail <= 1 && onClose()}
      className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-line bg-card p-0 text-text shadow-2xl"
    >
      <div className="p-6">
        <h2 id={titleId} className="mb-4 text-xl font-semibold">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  )
}

export const primaryButton =
  'flex-1 rounded-xl bg-accent px-4 py-3 font-semibold text-on-accent transition hover:brightness-95'
export const secondaryButton =
  'flex-1 rounded-xl border border-line bg-tile px-4 py-3 font-medium transition hover:border-muted'
export const dangerButton =
  'flex-1 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700'
