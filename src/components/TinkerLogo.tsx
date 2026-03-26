interface TinkerLogoProps {
  className?: string;
}

export function TinkerLogo({ className = "size-30" }: TinkerLogoProps) {
  return (
    <div className={`text-primary ${className}`}>
      <img src="/logo.png" alt="Tinker Logo" />
    </div>
  );
}
