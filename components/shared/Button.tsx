import { ButtonHTMLAttributes } from "react";

interface Props
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function TempleButton({
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className="rounded-full bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 transition-all duration-300 shadow-lg hover:scale-105"
    >
      {children}
    </button>
  );
}