import { X } from 'lucide-react';
import { IMAGES } from '../../data/clinicData';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VideoModal({ isOpen, onClose }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#1a3d1a] text-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center"
          aria-label="Close video preview"
        >
          <X className="w-4 h-4 text-white" />
        </button>
        <img
          src={IMAGES.rightVideo}
          alt="Clinic Reel Preview"
          className="w-full aspect-[9/12] object-cover opacity-80"
        />
        <div className="p-5 text-center">
          <p className="font-serif-display text-xl mb-1">Pet Care Tips &amp; Clinic Tour</p>
          <p className="text-xs text-white/80 mb-4">
            Follow Yggdrasil Veterinary Clinic on Facebook Reels &amp; TikTok for daily exotic
            and companion pet advice.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#E86A10] hover:bg-[#d45e0d] text-white text-xs font-medium px-5 py-2 rounded-full"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}