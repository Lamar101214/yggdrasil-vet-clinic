import { ArrowUpRight, Play, ArrowRight, Plus, Star } from 'lucide-react';
import { IMAGES } from '../../data/clinicData';

interface HeroProps {
  onOpenBooking: (service?: string) => void;
  onOpenVideo: () => void;
}

export function Hero({ onOpenBooking, onOpenVideo }: HeroProps) {
  return (
    <main id="home" className="flex-1 flex flex-col overflow-hidden relative">
      {/* ==================== DESKTOP LAYOUT (lg+) ==================== */}
      <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden">
        {/* Text Layer */}
        <div className="relative z-20 text-center px-12 pt-6 xl:pt-10">
          <h1 className="font-serif-display text-[#1a3d1a] text-[clamp(60px,7.5vw,110px)] leading-[0.95] tracking-tight">
            <span className="block">
              <span className="inline-block animate-word-pop delay-200 mr-4">Caring</span>
              <span className="inline-block animate-word-pop delay-300">for</span>
            </span>
            <span className="block">
              <span className="inline-block animate-word-pop delay-400 mr-4">Every</span>
              <span className="inline-block animate-word-pop delay-500">Companion</span>
            </span>
          </h1>
        </div>

        {/* Left Feature Card (Specialty Service) */}
        <div
          className="absolute top-[50px] left-12 z-20 animate-slide-in-left delay-600"
          style={{ width: 'clamp(160px, 14vw, 260px)' }}
        >
          <div className="relative aspect-[260/257] rounded-2xl overflow-hidden shadow-md bg-white">
            <img
              src={IMAGES.leftFeature}
              alt="Parasite Screening check-up"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => onOpenBooking('Parasite Screening')}
              className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-colors shadow"
              aria-label="Book Parasite Screening"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2.5 leading-snug">
            <p
              className="text-gray-700 font-medium"
              style={{ fontSize: 'clamp(12px, 0.95vw, 15px)' }}
            >
              Parasite Screening
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('Parasite Screening')}
              className="text-[#1a3d1a] font-semibold hover:underline"
              style={{ fontSize: 'clamp(12px, 0.95vw, 15px)' }}
            >
              Book Check-up
            </button>
          </div>
        </div>

        {/* Right Video Card (Clinic Reels) */}
        <div
          className="absolute top-[50px] right-12 z-20 animate-slide-in-right delay-700"
          style={{ width: 'clamp(120px, 10vw, 177px)' }}
        >
          <div className="relative aspect-[177/287] rounded-2xl overflow-hidden shadow-md bg-[#1a3d1a]">
            <img
              src={IMAGES.rightVideo}
              alt="Pet care tips reel thumbnail"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-3 left-0 right-0 flex flex-col items-center px-2 text-center">
              <button
                type="button"
                onClick={onOpenVideo}
                className="w-10 h-10 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white flex items-center justify-center transition-transform hover:scale-105 shadow-lg mb-2"
                aria-label="Play Pet Care Tips video"
              >
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </button>
              <p
                className="text-white/95 font-medium leading-tight"
                style={{ fontSize: 'clamp(10px, 0.72vw, 12px)' }}
              >
                Watch Pet Care Tips on Facebook &amp; Reels
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 3 Images */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end">
          {/* Left Image (Tortoise/Reptile) */}
          <div className="flex-1 relative animate-photo-reveal delay-700">
            <img
              src={IMAGES.bottomLeft}
              alt="Tortoise and reptile veterinary care"
              className="w-full h-[40vh] block object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div
              className="absolute left-6 z-20 flex items-center gap-3 text-white animate-scale-in delay-1000"
              style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
            >
              <div className="flex -space-x-2">
                <img
                  src={IMAGES.vetAvatar}
                  alt="Vet team"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white"
                />
                <div className="w-9 h-9 rounded-full bg-[#1a3d1a] border-2 border-white flex items-center justify-center">
                  <Plus className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-lg">897+</p>
                <p className="text-xs text-white/85">Facebook Community</p>
              </div>
            </div>
          </div>

          {/* Center Image (Cat/Dog & Vet - Tallest) */}
          <div className="flex-[1.265] relative animate-photo-reveal delay-600">
            <img
              src={IMAGES.bottomCenter}
              alt="Veterinarian holding a companion pet"
              className="w-full h-[50vh] block object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
            <div
              className="absolute left-0 right-0 z-20 flex flex-col items-center text-center px-6 animate-fade-up delay-1100"
              style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
            >
              <p className="text-white font-serif-display text-[clamp(22px,2vw,34px)] leading-tight mb-3 drop-shadow">
                Dogs, Cats &amp; Exotic Pets Welcome
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking('General Check-up')}
                className="inline-flex items-center gap-2 bg-[#E86A10] hover:bg-[#d45e0d] text-white font-medium text-sm px-6 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Image (Bird/Small Pet) */}
          <div className="flex-1 relative animate-photo-reveal delay-800">
            <img
              src={IMAGES.bottomRight}
              alt="Bird and exotic pet care"
              className="w-full h-[40vh] block object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div
              className="absolute right-6 z-20 flex flex-col items-end text-white animate-scale-in delay-1200"
              style={{ bottom: 'clamp(20px, 4vh, 50px)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-2xl">5.0</span>
                <Star className="w-5 h-5 fill-[#E86A10] text-[#E86A10]" />
              </div>
              <p className="text-xs text-white/90 font-medium">0967 167 8835</p>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== TABLET LAYOUT (md to lg) ==================== */}
      <div className="hidden md:flex lg:hidden flex-col flex-1 relative overflow-hidden">
        <div className="relative z-20 text-center px-6 pt-12">
          <h1 className="font-serif-display text-[#1a3d1a] text-7xl leading-[0.95] tracking-tight">
            <span className="block">
              <span className="inline-block animate-word-pop delay-200 mr-3">Caring</span>
              <span className="inline-block animate-word-pop delay-300">for</span>
            </span>
            <span className="block">
              <span className="inline-block animate-word-pop delay-400 mr-3">Every</span>
              <span className="inline-block animate-word-pop delay-500">Companion</span>
            </span>
          </h1>
        </div>

        {/* Left Card */}
        <div className="absolute top-[80px] left-4 w-[160px] z-20 animate-slide-in-left delay-600">
          <div className="relative aspect-[260/257] rounded-2xl overflow-hidden shadow-md bg-white">
            <img
              src={IMAGES.leftFeature}
              alt="Parasite Screening"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => onOpenBooking('Parasite Screening')}
              className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center"
              aria-label="Book Parasite Screening"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-700 font-medium">Parasite Screening</p>
          <button
            type="button"
            onClick={() => onOpenBooking('Parasite Screening')}
            className="text-xs text-[#1a3d1a] font-semibold"
          >
            Book Check-up
          </button>
        </div>

        {/* Right Video Card */}
        <div className="absolute top-[80px] right-4 w-[120px] z-20 animate-slide-in-right delay-700">
          <div className="relative aspect-[177/287] rounded-2xl overflow-hidden shadow-md bg-[#1a3d1a]">
            <img
              src={IMAGES.rightVideo}
              alt="Pet care tips reel"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-0 right-0 flex flex-col items-center px-1.5 text-center">
              <button
                type="button"
                onClick={onOpenVideo}
                className="w-8 h-8 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center mb-1.5"
                aria-label="Play video"
              >
                <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
              </button>
              <p className="text-[9px] text-white leading-tight">
                Watch Pet Care Tips on Reels
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 3 Images */}
        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end">
          <div className="flex-1 relative animate-photo-reveal delay-700">
            <img
              src={IMAGES.bottomLeft}
              alt="Tortoise care"
              className="w-full h-[38vh] block object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-4 z-20 flex items-center gap-2 text-white">
              <div className="flex -space-x-2">
                <img
                  src={IMAGES.vetAvatar}
                  alt="Vet"
                  className="w-7 h-7 rounded-full object-cover border border-white"
                />
                <div className="w-7 h-7 rounded-full bg-[#1a3d1a] border border-white flex items-center justify-center">
                  <Plus className="w-3 h-3" />
                </div>
              </div>
              <span className="text-sm font-semibold">897+</span>
            </div>
          </div>

          <div className="flex-[1.265] relative animate-photo-reveal delay-600">
            <img
              src={IMAGES.bottomCenter}
              alt="Veterinarian holding pet"
              className="w-full h-[46vh] block object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-0 right-0 z-20 flex flex-col items-center text-center px-3">
              <p className="text-white font-serif-display text-xl mb-2">
                Dogs, Cats &amp; Exotic Pets Welcome
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking('General Check-up')}
                className="inline-flex items-center gap-1.5 bg-[#E86A10] hover:bg-[#d45e0d] text-white text-xs font-medium px-4 py-2 rounded-full shadow"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 relative animate-photo-reveal delay-800">
            <img
              src={IMAGES.bottomRight}
              alt="Bird care"
              className="w-full h-[38vh] block object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 right-4 z-20 flex items-center gap-1 text-white">
              <span className="font-semibold text-lg">5.0</span>
              <Star className="w-4 h-4 fill-[#E86A10] text-[#E86A10]" />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE LAYOUT (below md) ==================== */}
      <div className="flex md:hidden flex-col flex-1 justify-between overflow-hidden">
        <div className="px-4 pt-24 pb-4 flex flex-col items-center text-center">
          <h1 className="font-serif-display text-[#1a3d1a] text-[36px] leading-[1.05] tracking-tight animate-text-reveal delay-200">
            Caring for Every Companion
          </h1>
          <p className="text-xs text-gray-600 mt-1.5 animate-fade-in delay-300">
            Companion &amp; Exotic Veterinary Care
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking('General Check-up')}
            className="mt-3 inline-flex items-center gap-1.5 bg-[#E86A10] hover:bg-[#d45e0d] text-white text-xs font-medium px-5 py-2.5 rounded-full shadow animate-fade-up delay-400"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Two Cards Side-by-Side */}
          <div className="w-full flex gap-3 mt-4 animate-fade-up delay-500">
            <div className="flex-1 text-left">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-sm bg-white">
                <img
                  src={IMAGES.leftFeature}
                  alt="Parasite Screening"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onOpenBooking('Parasite Screening')}
                  className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center"
                  aria-label="Book Parasite Screening"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-gray-700 font-medium">Parasite Screening</p>
            </div>

            <div className="flex-1">
              <div className="relative aspect-[3/4] max-h-[168px] w-full rounded-2xl overflow-hidden shadow-sm bg-[#1a3d1a]">
                <img
                  src={IMAGES.rightVideo}
                  alt="Pet care tips reel"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#1a3d1a] text-white flex items-center justify-center"
                  aria-label="Play video"
                >
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="w-full flex items-center justify-between py-3 px-2 mt-2 border-y border-[#1a3d1a]/10 animate-fade-in delay-600">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <img
                  src={IMAGES.vetAvatar}
                  alt="Vet team"
                  className="w-7 h-7 rounded-full object-cover border border-white"
                />
                <div className="w-7 h-7 rounded-full bg-[#1a3d1a] border border-white flex items-center justify-center">
                  <Plus className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="text-left leading-tight">
                <span className="font-semibold text-sm text-[#1a3d1a] block">897+</span>
                <span className="text-[10px] text-gray-600">Followers</span>
              </div>
            </div>

            <div className="h-6 w-px bg-[#1a3d1a]/15" />

            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm text-[#1a3d1a]">5.0</span>
              <Star className="w-4 h-4 fill-[#E86A10] text-[#E86A10]" />
            </div>
          </div>
        </div>

        {/* Bottom 3 Images */}
        <div className="grid grid-cols-3 gap-2 px-4 pb-4 w-full animate-photo-reveal delay-700">
          <img
            src={IMAGES.bottomLeft}
            alt="Tortoise care"
            className="w-full h-36 object-cover object-center rounded-xl"
          />
          <img
            src={IMAGES.bottomCenter}
            alt="Veterinarian holding pet"
            className="w-full h-36 object-cover object-top rounded-xl"
          />
          <img
            src={IMAGES.bottomRight}
            alt="Bird care"
            className="w-full h-36 object-cover object-top rounded-xl"
          />
        </div>
      </div>
    </main>
  );
}