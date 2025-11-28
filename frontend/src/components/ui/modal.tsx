/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

export const ModalDialog = ({
  isOpen,
  onClose,
  children,
  className = "",
}: ModalProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      const timer = setTimeout(() => setIsAnimating(true), 10);
      return () => clearTimeout(timer);
    } else if (isVisible) {
      setIsClosing(true);
      setIsAnimating(false);

      const timer = setTimeout(() => {
        setIsVisible(false);
        setIsClosing(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isOpen, isVisible]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={handleOverlayClick}
      className={`
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50 backdrop-blur-sm
        transition-all duration-300 ease-out
        ${isAnimating ? "opacity-100" : "opacity-0"}
      `}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          bg-white rounded-xl shadow-2xl p-6 min-w-[300px]
          ${className}
          transform transition-all duration-300 ease-out
          ${
            isAnimating && !isClosing
              ? "scale-100 translate-y-0 opacity-100"
              : "scale-95 -translate-y-4 opacity-90"
          }
        `}
      >
        <div className="relative">{children}</div>
      </div>
    </div>
  );
};
