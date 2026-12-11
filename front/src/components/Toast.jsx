import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const icones = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  const dismiss = useCallback(() => setToast(null), [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3800)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && <Toast toast={toast} onDismiss={dismiss} />}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast deve ser usado dentro de ToastProvider')
  return context
}

export function Toast({ toast, onDismiss }) {
  const Icon = icones[toast.type] ?? Info
  const color =
    toast.type === 'error'
      ? 'text-red-700'
      : toast.type === 'info'
        ? 'text-warning-text'
        : 'text-success-text'

  return (
    <div
      className="fixed right-4 top-4 z-[100] flex max-w-sm items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-xl sm:right-6 sm:top-6"
      role={toast.type === 'error' ? 'alert' : 'status'}
      aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} aria-hidden="true" />
      <p className="pr-1 text-sm font-medium text-ink">{toast.message}</p>
      <button
        type="button"
        aria-label="Fechar notificação"
        onClick={onDismiss}
        className="rounded-lg p-1 text-muted hover:bg-page"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
