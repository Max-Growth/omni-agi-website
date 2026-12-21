interface BrandNameProps {
  className?: string;
}

export function BrandName({ className = '' }: BrandNameProps) {
  return (
    <span className={`font-display tracking-tight ${className}`}>
      <span className="text-white">Omni</span>{' '}
      <span className="text-[#3B82F6]">AGI</span>
    </span>
  );
}
