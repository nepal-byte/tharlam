interface PlaceholderImageProps {
  label: string;
  className?: string;
}

export default function PlaceholderImage({ label, className = '' }: PlaceholderImageProps) {
  return (
    // FIXED PADDING: Capped at p-6 (24px) instead of growing to p-10 (40px)
    <div className={`bg-neutral-200 flex items-center justify-center p-4 md:p-6 ${className}`}>
      {/* FIXED TEXT: Capped at text-base (16px) instead of growing to 2xl (24px) */}
      <span className="text-neutral-400 text-xs md:text-sm text-center break-words leading-relaxed">
        {label}
      </span>
    </div>
  );
}