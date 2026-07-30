// "use client";

// import { createContext, useContext, useState, useCallback } from "react";

// const ToastContext = createContext();

"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from "react";
import { LuCheck, LuX, LuInfo, LuBell } from "react-icons/lu";

const ToastContext = createContext();
let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());
  const ANIM_MS = 300;
  const MAX_TOASTS = 5;

  const clearTimer = (id) => {
    const t = timers.current.get(id);
    if (t) {
      clearTimeout(t);
      timers.current.delete(id);
    }
  };

  const scheduleHide = (id, duration) => {
    clearTimer(id);
    const hide = () => {
      setToasts((s) =>
        s.map((x) => (x.id === id ? { ...x, leaving: true } : x)),
      );
      // remove after exit animation
      const removeTimer = setTimeout(() => {
        setToasts((s) => s.filter((x) => x.id !== id));
        timers.current.delete(id);
      }, ANIM_MS);
      timers.current.set(id, removeTimer);
    };
    const t = setTimeout(hide, duration);
    timers.current.set(id, t);
  };

  const showToast = useCallback((payload, opts = {}) => {
    // payload may be string or { message, type }
    const id = ++idCounter;
    const message = typeof payload === "string" ? payload : payload.message;
    const type =
      opts.type || (typeof payload === "object" && payload.type) || "default";
    const duration =
      opts.duration ??
      (typeof payload === "object" && payload.duration) ??
      2500;

    const toast = { id, message, type, duration, leaving: false };

    setToasts((s) => {
      const next = [...s, toast];
      // keep max stack
      if (next.length > MAX_TOASTS) next.shift();
      return next;
    });

    // schedule hide on next tick so the toast can mount and run enter animations
    setTimeout(() => scheduleHide(id, duration), 1000);
  }, []);

  const removeToast = useCallback((id) => {
    clearTimer(id);
    setToasts((s) => s.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), ANIM_MS);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      <div
        aria-live="polite"
        className="fixed top-6 right-6 z-50 flex w-auto max-w-xs flex-col gap-3"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            onMouseEnter={() => clearTimer(t.id)}
            onMouseLeave={() => scheduleHide(t.id, 1600)}
            className={`group relative flex items-start gap-3 overflow-hidden rounded-lg border px-4 py-3 shadow-lg transition-transform duration-300 ease-out ${
              t.leaving
                ? "translate-y-3 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
            style={{
              background:
                t.type === "success"
                  ? "#ECFDF5"
                  : t.type === "error"
                    ? "#FEF2F2"
                    : t.type === "info"
                      ? "#EFF6FF"
                      : "#FFFFFF",
              borderColor: "rgba(0,0,0,0.06)",
            }}
          >
            <div className="mt-0.5 flex h-6 w-6 items-center justify-center text-xl">
              {t.type === "success" ? (
                <LuCheck className="text-green-600" />
              ) : t.type === "error" ? (
                <LuX className="text-red-600" />
              ) : t.type === "info" ? (
                <LuInfo className="text-blue-600" />
              ) : (
                <LuBell className="text-gray-700" />
              )}
            </div>

            <div className="flex-1 pr-6">
              <div className="text-sm font-medium text-[#1A1510]">
                {t.message}
              </div>
            </div>

            <button
              aria-label="Dismiss"
              onClick={() => removeToast(t.id)}
              className="absolute right-2 top-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            >
              <LuX />
            </button>

            <div
              aria-hidden
              className={`absolute bottom-0 left-0 h-0.5 ${t.type === "success" ? "bg-green-500" : t.type === "error" ? "bg-red-500" : t.type === "info" ? "bg-blue-500" : "bg-gray-400"}`}
              style={{
                width: "100%",
                transformOrigin: "left",
                animation: `toast-progress ${t.duration}ms linear forwards`,
              }}
            />
          </div>
        ))}

        <style>{`@keyframes toast-progress { from { transform: scaleX(1); } to { transform: scaleX(0); } }`}</style>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContext;
