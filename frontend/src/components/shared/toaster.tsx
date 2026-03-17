import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"
import { useToastStore } from "@/store/toastStore"

export function Toaster() {
  const { toasts, removeToast } = useToastStore()

  return (
    <ToastProvider>
      {toasts.map(({ id, title, message, type }) => (
        <Toast key={id} variant={type} onOpenChange={(open) => { if (!open) removeToast(id) }}>
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {message && (
              <ToastDescription>{message}</ToastDescription>
            )}
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  )
}