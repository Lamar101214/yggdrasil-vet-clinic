import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../../data/clinicData';

interface SpeciesProps {
  onBookSpecies: (service?: string) => void;
}

const SPECIES_LIST = [
  {
    name: 'Dogs & Cats',
    subtitle: 'Routine wellness, vaccines, parasite screening & diagnostics',
    image: IMAGES.bottomCenter,
    service: 'General Check-up',
  },
  {
    name: 'Reptiles & Tortoises',
    subtitle: 'Shell health, habitat review, nutrition & gentle handling',
    image: IMAGES.bottomLeft,
    service: 'Exotic Pet Wellness',
  },
  {
    name: 'Birds & Parrots',
    subtitle: 'Avian check-ups, wing/beak care & respiratory screening',
    image: IMAGES.bottomRight,
    service: 'Exotic Pet Wellness',
  },
  {
    name: 'Small Mammals',
    subtitle: 'Rabbits, guinea pigs, hamsters & sugar gliders',
    image: IMAGES.leftFeature,
    service: 'Exotic Pet Wellness',
  },
];

export function Species({ onBookSpecies }: SpeciesProps) {
  return (
    <section id="species" className="bg-[#EFFDF0] py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E86A10]">
              Species We Treat
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-[#1a3d1a] mt-2 leading-tight">
              From Furry Friends to Exotic Companions
            </h2>
          </div>
          <p className="text-sm text-gray-600 max-w-sm">
            Every species has unique needs. Our clinic provides calm, species-appropriate care for
            every companion that walks—or flies—through our doors.
          </p>
        </div>

        {/* 4-Card Visual Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPECIES_LIST.map(({ name, subtitle, image, service }) => (
            <button
              key={name}
              type="button"
              onClick={() => onBookSpecies(service)}
              className="group relative h-[320px] rounded-3xl overflow-hidden text-left shadow-md focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
            >
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-serif-display text-2xl leading-tight mb-1">{name}</h3>
                <p className="text-xs text-white/85 leading-relaxed mb-3">{subtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E86A10] group-hover:text-white transition-colors">
                  <span>Book Visit</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}