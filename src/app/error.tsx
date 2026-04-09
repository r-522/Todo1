'use client'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <p className="text-sm font-medium text-slate-900">Something went wrong</p>
        <p className="mt-1 text-sm text-slate-400">{error.message}</p>
        <button
          onClick={reset}
          className="mt-4 text-sm text-slate-900 underline underline-offset-4 hover:text-slate-600 focus-visible:outline-none"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
