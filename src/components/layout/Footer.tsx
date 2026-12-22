import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { YggdrasilLogo } from '../ui/YggdrasilLogo';

interface FooterProps {
  onAdminClick?: () => void;
}

export function Footer({ onAdminClick }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#1a3d1a]/10 py-14 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand & Intro */}
        <div className="space-y-4">
          <YggdrasilLogo />
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
            Veterinary Clinic for animals with fur and scales.
          </p>
        </div>

        {/* Contact Details */}
        <div className="space-y-3">
          <h3 className="font-serif-display text-xl text-[#1a3d1a]">Contact Us</h3>
          <ul className="space-y-2.5 text-sm text-gray-600">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E86A10] shrink-0 mt-0.5" />
              <span>26-C BF Road, Barangay Holy Spirit, Quezon City, Philippines</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#E86A10] shrink-0" />
              <a href="tel:09671678835" className="hover:text-[#1a3d1a] transition-colors">
                0967 167 8835
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#E86A10] shrink-0" />
              <a
                href="mailto:yggdrasilveterinaryclinic@gmail.com"
                className="hover:text-[#1a3d1a] transition-colors break-all"
              >
                yggdrasilveterinaryclinic@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Hours / Quick Info */}
        <div className="space-y-3">
          <h3 className="font-serif-display text-xl text-[#1a3d1a]">Clinic Info</h3>
          <div className="flex items-start gap-2.5 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-[#E86A10] shrink-0 mt-0.5" />
            <p>
              Walk-ins welcome. Online bookings are confirmed by call or text &bull; Pay-at-clinic only.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Yggdrasil Veterinary Clinic. All rights reserved.</p>
        {onAdminClick && (
          <button
            type="button"
            onClick={onAdminClick}
            className="hover:text-[#1a3d1a] underline transition-colors"
          >
            Staff Login
          </button>
        )}
      </div>
    </footer>
  );
}
