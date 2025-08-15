import { useEffect, useState } from "react";

export type ToastType = "success" | "error";

export type ToastProps = {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
};

export const Toast = ({
  message,
  type = "success",
  duration = 3000,
  onClose,
}: ToastProps) => {
  const [visible, setVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        setShouldRender(false);
        onClose?.();
      }, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!shouldRender) return null;

  const colors: Record<ToastType, string> = {
    success: "#22c55e",
    error: "#ef4444",
  };

  const transformStyle =
    type === "error"
      ? visible
        ? "translateY(0)"
        : "translateY(-10px)"
      : visible
      ? "translateY(0)"
      : "translateY(20px)";

  const opacityStyle = type === "error" ? (visible ? 1 : 0) : visible ? 1 : 0;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1rem",
        right: "1rem",
        minWidth: "200px",
        padding: "1rem 1.25rem",
        backgroundColor: colors[type],
        color: "#fff",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        fontFamily: "sans-serif",
        transform: transformStyle,
        opacity: opacityStyle,
        transition: "transform 0.3s ease, opacity 0.3s ease",
        zIndex: 9999,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{message}</span>
        <button
          onClick={() => setVisible(false)}
          style={{
            marginLeft: "1rem",
            background: "transparent",
            border: "none",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
};
