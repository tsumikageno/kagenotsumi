import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  componentStack: string | null
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
    componentStack: null,
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ componentStack: info.componentStack ?? null })

    if (import.meta.env.DEV) {
      console.error('Kage no Tsumi caught a rendering error:', error, info.componentStack)
    }
  }

  private retry = () => {
    this.setState({
      hasError: false,
      error: null,
      componentStack: null,
    })
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    const isDevelopment = import.meta.env.DEV

    return (
      <section
        role="alert"
        className="flex min-h-[60vh] items-center justify-center px-5 py-20"
      >
        <div className="w-full max-w-2xl border border-white/10 bg-[#0a0a0b] px-6 py-12 text-center sm:px-10">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#FFEAF2]/70">
            KAGE NO TSUMI · {isDevelopment ? 'DEVELOPMENT ERROR' : 'A SHADOW IN THE SYSTEM'}
          </p>
          <p className="font-display text-5xl text-[#FFEAF2] sm:text-6xl">
            {isDevelopment ? 'Render interrupted.' : 'Something went wrong.'}
          </p>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/55">
            {isDevelopment
              ? 'A component could not render. Review the error details below, then retry after fixing the issue.'
              : 'This part of the site could not load properly. Your place in the story is still here — try again or return home.'}
          </p>

          {isDevelopment && this.state.error && (
            <div className="mt-8 border border-[#FFEAF2]/15 bg-black/60 p-4 text-left">
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#FFEAF2]/70">
                Error details
              </p>
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words font-mono text-xs leading-6 text-white/80">
                {this.state.error.message}
              </pre>
              {this.state.componentStack && (
                <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap break-words border-t border-white/10 pt-4 font-mono text-[10px] leading-5 text-white/45">
                  {this.state.componentStack}
                </pre>
              )}
            </div>
          )}

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={this.retry}
              className="border border-[#FFEAF2]/70 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFEAF2] transition hover:bg-[#FFEAF2] hover:text-black"
            >
              Try again
            </button>
            <a
              href="/"
              className="border border-white/15 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/40 hover:text-white"
            >
              Back to home
            </a>
          </div>
          <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-white/25">
            NO CAP. JUST CARRY.
          </p>
        </div>
      </section>
    )
  }
}
