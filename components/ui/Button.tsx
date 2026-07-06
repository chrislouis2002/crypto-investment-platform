interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Button({
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold transition-all duration-300 hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-lg"
    >
      {children}
    </button>
  );
}