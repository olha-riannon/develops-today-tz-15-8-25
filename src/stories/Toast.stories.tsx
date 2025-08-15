/* eslint-disable storybook/no-renderer-packages */
import { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { Toast, ToastType } from "../components/Toast/Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};

export default meta;

const Template: StoryFn<typeof Toast> = (args) => {
  const [toasts, setToasts] = useState<{ id: number; props: typeof args }[]>(
    []
  );

  const addToast = (type: ToastType, duration: number) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, props: { ...args, type, duration } }]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "1rem" }}>
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => addToast("success", 3000)}
          style={{
            padding: "0.5rem 1rem",
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Success (slide, 3s)
        </button>
        <button
          onClick={() => addToast("error", 4000)}
          style={{
            padding: "0.5rem 1rem",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Error (fade, 4s)
        </button>
      </div>

      {toasts.map((t) => (
        <Toast key={t.id} {...t.props} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
};

export const InteractiveToasts = Template.bind({});
InteractiveToasts.args = {
  message: "This is a toast message",
};
