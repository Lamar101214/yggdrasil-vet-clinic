interface YggdrasilLogoProps {
  className?: string;
}

export function YggdrasilLogo({ className = '' }: YggdrasilLogoProps) {
  return (
    <div className={`flex items-center gap-3 shrink-0 ${className}`}>
      <img
        src="/yggdrasil-logo.jpeg"
        alt="Yggdrasil Veterinary Clinic"
        className="h-14 w-14 lg:h-16 lg:w-16 object-contain mix-blend-multiply shrink-0"
      />
      <div className="flex flex-col leading-tight gap-0.5">
        <span className="font-serif-display text-[20px] lg:text-[24px] text-[#1a3d1a] tracking-tight whitespace-nowrap">
          Yggdrasil
        </span>
        <span className="text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.14em] text-[#1a3d1a]/70 whitespace-nowrap">
          Veterinary Clinic
        </span>
      </div>
    </div>
  );
}