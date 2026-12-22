import { Clock, MapPin, Phone, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { IMAGES } from '../../data/clinicData';

interface AboutProps {
  onBookClick: () => void;
}

const HOURS = [
  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'By Appointment Only' },
];

export function About({ onBookClick }: AboutProps) {
  return (
    <section id="about" className="bg-white py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Clinic / Vet Intro */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E86A10]">
            About Yggdrasil
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[#1a3d1a] mt-2 leading-tight">
            Rooted in Gentle, Evidence-Based Care
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-4 leading-relaxed">
            Named after the tree of life, Yggdrasil Veterinary Clinic is built around calm
            handling, thorough diagnostics, and honest communication. Whether you are bringing in a
            playful puppy, a senior cat, or a delicate reptile, we take the time to make every
            visit stress-free.
          </p>

          {/* Lead Vet Mini Card */}
          <div className="mt-7 flex items-center gap-4 bg-[#EFFDF0] border border-[#1a3d1a]/10 rounded-2xl p-4">
            <img
              src={IMAGES.vetAvatar}
              alt="Lead Veterinarian"
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
            />
            <div>
              <p className="font-serif-display text-xl text-[#1a3d1a] leading-snug">
                Lead Veterinarian &amp; Care Team
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Dedicated to companion &amp; exotic animal wellness, parasite screening, and
                preventive care.
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-gray-600">
            <ShieldCheck className="w-4 h-4 text-[#1a3d1a]" />
            <span>Pay-at-clinic only &bull; Transparent rates discussed before treatment</span>
          </div>
        </div>

        {/* Right: Location & Hours Card (anchored for header MapPin icon) */}
        <div
          id="location"
          className="bg-[#1a3d1a] text-white rounded-3xl p-8 shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10 space-y-6">
            <div>
              <h3 className="font-serif-display text-3xl leading-tight">Visit Our Clinic</h3>
              <p className="text-xs text-white/75 mt-1">
                Walk-ins are welcome, and pre-booked requests get priority slots.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E86A10] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Clinic Address</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=26-C+BF+Road+Barangay+Holy+Spirit+Quezon+City+Philippines"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/80 hover:text-white underline underline-offset-2 mt-0.5 inline-block transition-colors"
                  >
                    26-C BF Road, Barangay Holy Spirit, Quezon City, Philippines
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E86A10] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Call or Text</p>
                  <a
                    href="tel:09671678835"
                    className="text-xs text-white/80 hover:text-white underline mt-0.5 inline-block"
                  >
                    0967 167 8835
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E86A10] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:yggdrasilveterinaryclinic@gmail.com"
                    className="text-xs text-white/80 hover:text-white underline mt-0.5 inline-block break-all"
                  >
                    yggdrasilveterinaryclinic@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E86A10] mt-0.5 shrink-0" />
                <div className="w-full">
                  <p className="font-medium mb-1.5">Operating Hours</p>
                  <div className="space-y-1 text-xs text-white/80">
                    {HOURS.map(({ day, time }) => (
                      <div key={day} className="flex justify-between gap-4 border-b border-white/10 pb-1">
                        <span>{day}</span>
                        <span className="font-medium text-white">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E86A10] hover:bg-[#d45e0d] text-white font-medium text-sm py-3 rounded-full transition-colors shadow"
            >
              <span>Request a Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
