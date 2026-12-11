import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null);

  const showToast = useCallback((text) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-[60] flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-pill bg-paper px-5 py-3 text-sm font-semibold text-ink shadow-lg"
        >
          <CheckCircle2 size={18} className="text-brand" />
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }
  return context;
}
