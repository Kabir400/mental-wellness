"use client";

import { useEffect, useState } from "react";

export default function HeadphonesModal({ isOpen, onClose, onConfirm }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setTimeout(() => setIsVisible(false), 300); // Wait for transition
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        isOpen ? "bg-slate-900/60 backdrop-blur-md" : "bg-transparent backdrop-blur-none pointer-events-none"
      }`}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-4"
        }`}
      >
        <div className="p-8 text-center flex flex-col items-center">
          {/* Animated Headphone Icon */}
          <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
            <div className="absolute inset-0 bg-violet-100 rounded-full animate-ping opacity-70" style={{ animationDuration: "3s" }}></div>
            <div className="relative bg-violet-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 14c0-2.21 1.79-4 4-4v0c2.21 0 4 1.79 4 4v0c0 1.657-1.343 3-3 3H5c-1.105 0-2-.895-2-2v0zm10 0c0-2.21 1.79-4 4-4v0c2.21 0 4 1.79 4 4v0c0 1.657-1.343 3-3 3h-3c-1.105 0-2-.895-2-2v0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14V10a8 8 0 1116 0v4" />
              </svg>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 tracking-tight mb-3">
            Use Headphones
          </h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            For the most tranquil and immersive experience, we highly recommend wearing your favorite headphones.
          </p>

          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={onConfirm}
              className="w-full py-3.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              Continue with Audio
            </button>
            <button
              onClick={onClose}
              className="w-full py-3.5 px-4 text-sm font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
