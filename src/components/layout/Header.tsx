import { Calendar, MapPin } from 'lucide-react';
import { YggdrasilLogo } from '../ui/YggdrasilLogo';
import { IMAGES } from '../../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  return (
    <header className="shrink-0 w-full px-4 sm:px-6 lg:px-12 py-4 relative z-30 flex items-center justify-between animate-fade-in delay-100">
      {/* Left Logo */}
      <a href="#home" className="block shrink-0" aria-label="Yggdrasil Veterinary Clinic Home">
        <div className="hidden lg:block w-[205px] h-[52px]">
          <YggdrasilLogo className="h-full" />
        </div>
        <div className="lg:hidden w-[130px] h-[33px]">
          <YggdrasilLogo className="h-full" />
        </div>
      </a>

      {/* Center Nav (hidden below md) */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium animate-fade-in delay-200">
        <a href="#home" className="text-gray-900 hover:text-[#1a3d1a] transition-colors">
          Home
        </a>
        <a href="#services" className="text-gray-600 hover:text-[#1a3d1a] transition-colors">
          Services
        </a>
        <a href="#species" className="text-gray-600 hover:text-[#1a3d1a] transition-colors">
          Species We Treat
        </a>
        <a href="#about" className="text-gray-600 hover:text-[#1a3d1a] transition-colors">
          About
        </a>
        <a href="#reviews" className="text-gray-600 hover:text-[#1a3d1a] transition-colors">
          Reviews
        </a>
      </nav>

      {/* Right Actions (no cart / online payment — pay-at-clinic) */}
      <div className="flex items-center gap-2 sm:gap-3 animate-fade-in delay-300">
        
        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#E86A10] hover:bg-[#d45e0d] text-white text-sm font-medium transition-colors shadow-sm"
        >
          <Calendar className="w-4 h-4" />
          <span className="hidden sm:inline">Book Now</span>
        </button>

        <a
          href="#location"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1a3d1a]/20 text-[#1a3d1a] hover:bg-[#1a3d1a] hover:text-white transition-colors"
          aria-label="Clinic Location"
          title="Find Our Clinic"
        >
          <MapPin className="w-4 h-4" />
        </a>

        <img
          src={IMAGES.vetAvatar}
          alt="Lead Veterinarian"
          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
        />
      </div>
    </header>
  );
}