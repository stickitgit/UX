import type { ReactNode } from "react";

export default function Button({
  children,
  onClick,
  secondary = false,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      className={secondary ? "button button-secondary" : "button"}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}
