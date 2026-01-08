"use client";

import { useState, useCallback } from "react";

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 2500);
  }, []);

  const Toast = () =>
    message ? (
      <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 animate-in fade-in slide-in-from-bottom-2 rounded-full bg-blue-400 px-5 py-2.5 text-sm font-medium text-white shadow-xl">
        {message}
      </div>
    ) : null;

  return { showToast, Toast };
}
