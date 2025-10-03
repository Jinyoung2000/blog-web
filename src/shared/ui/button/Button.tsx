import type { ButtonHTMLAttributes } from "react";
import * as styles from "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const combinedClassName = [
    styles.button[variant],
    styles.size[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
