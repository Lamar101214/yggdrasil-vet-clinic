import {
  Stethoscope,
  Microscope,
  Syringe,
  Leaf,
  FlaskConical,
  HeartHandshake,
} from 'lucide-react';

interface ServicesProps {
  onBookService: (service: string) => void;
}

const SERVICES = [
  {
    title: 'General Check-up',
    description:
      'Comprehensive head-to-tail physical exams, nutrition guidance, and preventive wellness plans for dogs and cats.',
    icon: Stethoscope,
    tag: 'Most Popular',
  },
  {
    title: 'Parasite Screening',
    description:
      'Gentle fecal, blood, and skin screening to detect and treat internal and external parasites early.',
    icon: Microscope,
    tag: 'Featured',
  },
  {
    title: 'Vaccination',
    description:
      'Core and lifestyle immunization schedules tailored to protect puppies, kittens, and adult companions.',
    icon: Syringe,
  },
  {
    title: 'Exotic Pet Wellness',
    description:
      'Specialized check-ups, habitat reviews, and safe handling for birds, tortoises, reptiles, and small mammals.',
    icon: Leaf,
  },
  {
    title: 'Diagnostics & Lab',
    description:
      'In-clinic blood chemistry, microscopy, and rapid screening tests for fast, accurate treatment decisions.',
    icon: FlaskConical,
  },
  {
    title: 'Deworming & Groom Care',
    description:
      'Routine deworming, nail trims, wing/beak checks, and tick & flea prevention plans.',
    icon: HeartHandshake,
  },
];

export function Services({ onBookService }: ServicesProps) {
  return (
    <section id="services" className="bg-white py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E86A10]">
            What We Offer
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[#1a3d1a] mt-2 leading-tight">
            Compassionate Care for Every Stage of Life
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-3">
            From routine check-ups to exotic pet diagnostics. Pay-at-clinic only—no online payment
            required to reserve your slot.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ title, description, icon: Icon, tag }) => (
            <div
              key={title}
              className="group relative bg-[#EFFDF0]/60 hover:bg-[#EFFDF0] border border-[#1a3d1a]/10 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1a3d1a] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  {tag && (
                    <span className="text-[11px] font-medium bg-[#E86A10]/10 text-[#E86A10] px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display text-2xl text-[#1a3d1a] mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
              </div>

              <button
                type="button"
                onClick={() => onBookService(title)}
                className="mt-6 w-full py-2.5 px-4 rounded-full bg-[#1a3d1a] hover:bg-[#E86A10] text-white text-sm font-medium transition-colors shadow-sm"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}