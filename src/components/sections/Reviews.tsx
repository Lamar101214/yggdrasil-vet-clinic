import { Star, Quote, Play, Users } from 'lucide-react';

interface ReviewsProps {
  onOpenVideo: () => void;
}

const TESTIMONIALS = [
  {
    name: 'Camille R.',
    pet: 'African Spurred Tortoise',
    quote:
      'Finally found a vet who is genuinely gentle and knowledgeable with reptiles. They took the time to check our tortoise’s shell and gave us clear habitat tips.',
  },
  {
    name: 'Mark D.',
    pet: 'Shih Tzu & Persian Cat',
    quote:
      'Calm clinic atmosphere and very transparent pricing. No surprise fees, and booking our check-up was fast and hassle-free.',
  },
  {
    name: 'Bianca L.',
    pet: 'Cockatiel',
    quote:
      'Our bird usually panics at check-ups, but the team handled her so gently during parasite screening. Worth every visit!',
  },
  {
    name: 'Joshua M.',
    pet: 'Holland Lop Rabbit',
    quote:
      'Not every clinic knows how to handle small mammals properly. The vet explained every step and gave us a practical diet checklist.',
  },
  {
    name: 'Trisha V.',
    pet: 'Golden Retriever',
    quote:
      'Super smooth pay-at-clinic booking. They called to confirm our slot the same day and there was barely any wait when we arrived.',
  },
  {
    name: 'Paolo S.',
    pet: 'Bearded Dragon',
    quote:
      'Clean clinic, patient staff, and honest advice. Definitely our go-to vet for both our exotic pets and our family dog.',
  },
];

export function Reviews({ onOpenVideo }: ReviewsProps) {
  // Duplicate the list so the loop is seamless
  const loopItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="reviews" className="bg-[#EFFDF0] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header & Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E86A10]">
              Reviews &amp; Community
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-[#1a3d1a] mt-2 leading-tight">
              Trusted by Pet Parents
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-white border border-[#1a3d1a]/10 rounded-2xl px-4 py-2.5 shadow-sm">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#E86A10] text-[#E86A10]" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#1a3d1a]">5.0 Rating</span>
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#1a3d1a]/10 rounded-2xl px-4 py-2.5 shadow-sm">
              <Users className="w-4 h-4 text-[#1a3d1a]" />
              <span className="text-sm font-semibold text-[#1a3d1a]">897+ FB Community</span>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Auto-Scrolling Track */}
      <div className="relative w-full overflow-hidden py-2">
        <div className="animate-reviews-marquee gap-6 px-3">
          {loopItems.map(({ name, pet, quote }, index) => (
            <div
              key={`${name}-${index}`}
              className="w-[300px] sm:w-[340px] lg:w-[360px] shrink-0 bg-white border border-[#1a3d1a]/10 rounded-3xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-[#E86A10]/30 mb-3" />
                <p className="text-sm text-gray-700 leading-relaxed mb-5">
                  &ldquo;{quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-sm text-[#1a3d1a]">{name}</p>
                <p className="text-xs text-gray-500">Pet parent of {pet}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reels / Community CTA Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mt-10">
        <div className="bg-[#1a3d1a] text-white rounded-3xl px-6 py-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h3 className="font-serif-display text-2xl">Watch Daily Pet Care Tips</h3>
            <p className="text-xs text-white/80 mt-0.5">
              Quick guides on exotic and companion pet wellness on Facebook Reels &amp; TikTok.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenVideo}
            className="shrink-0 inline-flex items-center gap-2 bg-[#E86A10] hover:bg-[#d45e0d] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors shadow"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Watch Preview</span>
          </button>
        </div>
      </div>
    </section>
  );
}