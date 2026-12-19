"use client";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type ToastType = "success" | "error" | "info";
interface ToastItem { id: number; type: ToastType; message: string }
interface ConfirmOptions { title: string; message?: string; confirmLabel?: string; cancelLabel?: string; danger?: boolean }

interface Ctx {
  toast: (message: string, type?: ToastType) => void;
  confirm: (opts: ConfirmOptions) => Promise<boolean>;
}
const FeedbackCtx = createContext<Ctx>({ toast: () => {}, confirm: async () => false });
export const useFeedback = () => useContext(FeedbackCtx);

const icons = { success: CheckCircle2, error: XCircle, info: Info };
const tone = { success: "text-accent", error: "text-red-500", info: "text-sky-400" };

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [dialog, setDialog] = useState<(ConfirmOptions & { resolve: (v: boolean) => void }) | null>(null);
  const seq = useRef(0);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = ++seq.current;
    setToasts((t) => [...t.slice(-3), { id, type, message }]);
    window.setTimeout(() => dismiss(id), type === "error" ? 6000 : 3500);
  }, [dismiss]);

  const confirm = useCallback((opts: ConfirmOptions) => new Promise<boolean>((resolve) => setDialog({ ...opts, resolve })), []);
  const close = (v: boolean) => { dialog?.resolve(v); setDialog(null); };

  return (
    <FeedbackCtx.Provider value={{ toast, confirm }}>
      {children}

      <div className="pointer-events-none fixed bottom-4 right-4 left-4 z-[400] flex flex-col items-end gap-2 sm:left-auto" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon = icons[t.type];
            return (
              <motion.div key={t.id} layout initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: 40 }}
                role={t.type === "error" ? "alert" : "status"}
                className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line bg-card/95 p-4 shadow-2xl backdrop-blur">
                <Icon className={`mt-0.5 shrink-0 ${tone[t.type]}`} size={20} aria-hidden />
                <p className="flex-1 text-sm leading-snug">{t.message}</p>
                <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-muted hover:text-fg"><X size={16} /></button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>{dialog && <ConfirmDialog opts={dialog} onClose={close} />}</AnimatePresence>
    </FeedbackCtx.Provider>
  );
}

function ConfirmDialog({ opts, onClose }: { opts: ConfirmOptions; onClose: (v: boolean) => void }) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const okRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus(); // safe default: Cancel
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(false);
      if (e.key === "Tab") { // focus trap between the two buttons
        const a = document.activeElement;
        if (e.shiftKey && a === cancelRef.current) { e.preventDefault(); okRef.current?.focus(); }
        else if (!e.shiftKey && a === okRef.current) { e.preventDefault(); cancelRef.current?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev?.focus(); };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[500] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => onClose(false)} aria-hidden />
      <motion.div role="alertdialog" aria-modal="true" aria-labelledby="cf-title" aria-describedby="cf-msg"
        initial={{ opacity: 0, scale: 0.92, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
        className="relative w-full max-w-md rounded-3xl border border-line bg-card p-6 shadow-2xl sm:p-8">
        <div className={`mb-4 grid size-12 place-items-center rounded-2xl ${opts.danger ? "bg-red-500/10 text-red-500" : "bg-accent/10 text-accent"}`}>
          <AlertTriangle size={24} aria-hidden />
        </div>
        <h2 id="cf-title" className="font-display text-xl font-bold">{opts.title}</h2>
        {opts.message && <p id="cf-msg" className="mt-2 text-sm leading-relaxed text-muted">{opts.message}</p>}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button ref={cancelRef} onClick={() => onClose(false)} className="min-h-11 rounded-full border border-line px-6 text-sm font-semibold hover:border-accent">{opts.cancelLabel ?? "Cancel"}</button>
          <button ref={okRef} onClick={() => onClose(true)} className={`min-h-11 rounded-full px-6 text-sm font-semibold ${opts.danger ? "bg-red-500 text-white hover:bg-red-600" : "bg-accent text-accent-ink hover:opacity-90"}`}>{opts.confirmLabel ?? "Confirm"}</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
