"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type ToastPayload = {
  title: string;
  description?: string;
};

type ToastItem = ToastPayload & {
  id: number;
};

type ToastContextValue = {
  toast: (payload: ToastPayload) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

function Toast({ title, description }: ToastPayload) {
  return (
    <div className={cn("w-full rounded-md border bg-card p-4 text-card-foreground shadow-md")}> 
      <p className="text-sm font-semibold">{title}</p>
      {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const toast = React.useCallback((payload: ToastPayload) => {
    const id = Date.now() + Math.floor(Math.random() * 10000);

    setItems((current) => [...current, { id, ...payload }]);

    window.setTimeout(() => {
      setItems((current) => current.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2">
        {items.map((item) => (
          <Toast key={item.id} title={item.title} description={item.description} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}
