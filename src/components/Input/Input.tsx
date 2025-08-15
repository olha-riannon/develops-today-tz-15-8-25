import { useState } from "react";

const eyeClose = "img/eye-close.svg";
const eyeOpen = "img/eye-open.svg";
const clear = "img/clear-icon.svg";

type InputProps = {
  type?: "text" | "password" | "number";
  clearable?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export const Input = ({
  type = "text",
  clearable = false,
  value = "",
  onChange,
  placeholder = "",
}: InputProps) => {
  const [inputValue, setInputValue] = useState(value);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    setInputValue("");
    onChange?.("");
  };

  return (
    <div
      style={{ position: "relative", display: "inline-block", width: "350px" }}
    >
      <div>
        {type === "password" && (
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              top: "55%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#555",
            }}
            title={showPassword ? "Hide password" : "Show password"}
          >
            <img
              src={showPassword ? eyeOpen : eyeClose}
              alt="toggle password"
              width={20}
              height={20}
            />
          </button>
        )}

        <input
          type={type === "password" && showPassword ? "text" : type}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          style={{
            width: "250px",
            padding: "0.5rem 0.75rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            outline: "none",
            transition: "border-color 0.2s",
            margin: "0 2.5rem",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#ccc")}
        />
      </div>

      {clearable && inputValue && (
        <button
          onClick={handleClear}
          style={{
            position: "absolute",
            right: 0,
            top: "55%",
            transform: "translateY(-50%)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#555",
          }}
          title="Clear input"
        >
          <img src={clear} alt="clear" width={15} height={15} />
        </button>
      )}
    </div>
  );
};
