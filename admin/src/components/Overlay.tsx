interface OverlayProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function Overlay({ isOpen, onClick }: OverlayProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-black/50 lg:hidden"
      onClick={onClick}
    />
  );
}
