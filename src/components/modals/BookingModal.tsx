import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

const COOLDOWN_KEY = 'yggdrasil_last_booking_ts';
const COOLDOWN_MS = 2 * 60 * 1000; // 2 minutes

export function BookingModal({ isOpen, initialService, onClose }: BookingModalProps) {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [petSpecies, setPetSpecies] = useState('Dog');
  const [bookingService, setBookingService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Hidden trap for bots
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBookingService(initialService);
      setBookingSubmitted(false);
      setError('');
    }
  }, [isOpen, initialService]);

  if (!isOpen) return null;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Honeypot check: bots fill hidden fields; pretend it succeeded and drop it
    if (honeypot.trim() !== '') {
      setBookingSubmitted(true);
      return;
    }

    // 2. Cooldown check: prevent rapid duplicate submissions
    const lastTs = Number(localStorage.getItem(COOLDOWN_KEY) || '0');
    if (Date.now() - lastTs < COOLDOWN_MS) {
      setError('Please wait a couple of minutes before sending another booking request.');
      return;
    }

    // 3. PH mobile number validation (11 digits starting with 09)
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (!/^09\d{9}$/.test(cleanedPhone)) {
      setError('Please enter a valid PH mobile number (e.g. 0917 123 4567).');
      return;
    }

    setSubmitting(true);

    const { error: insertError } = await supabase.from('appointments').insert([
      {
        owner_name: ownerName.trim(),
        phone: cleanedPhone,
        pet_species: petSpecies,
        service: bookingService,
        preferred_date: preferredDate,
        notes: notes.trim() || null,
        status: 'pending',
      },
    ]);

    setSubmitting(false);

    if (insertError) {
      console.error('Supabase insert error:', insertError);
      setError(`Could not submit your request: ${insertError.message}`);
      return;
    }

    // Save cooldown timestamp & show confirmation
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    setBookingSubmitted(true);
    setOwnerName('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-gray-700" />
        </button>

        {bookingSubmitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#1a3d1a] mx-auto mb-3" />
            <h2 className="font-serif-display text-2xl text-[#1a3d1a] mb-2">
              Request Received
            </h2>
            <p className="text-sm text-gray-600 mb-5">
              Thank you! Our team will call or text to confirm your{' '}
              <strong>{bookingService}</strong> slot shortly. Payment is settled in person at
              the clinic.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white text-sm font-medium px-6 py-2.5 rounded-full"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div>
              <h2 className="font-serif-display text-2xl text-[#1a3d1a]">
                Book an Appointment
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Pay-at-clinic only &bull; No online payment required
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-3 py-2">
                {error}
              </div>
            )}

            {/* Hidden honeypot field for spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Owner Name
              </label>
              <input
                required
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Maria Santos"
                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Mobile Number
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0917 123 4567"
                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Pet Species
                </label>
                <select
                  value={petSpecies}
                  onChange={(e) => setPetSpecies(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
                >
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Bird / Parrot</option>
                  <option>Reptile / Tortoise</option>
                  <option>Small Mammal</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Service
                </label>
                <select
                  value={bookingService}
                  onChange={(e) => setBookingService(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
                >
                  <option>General Check-up</option>
                  <option>Parasite Screening</option>
                  <option>Exotic Pet Wellness</option>
                  <option>Vaccination</option>
                  <option>Diagnostics &amp; Lab</option>
                  <option>Deworming &amp; Groom Care</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Preferred Date
              </label>
              <input
                required
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. First visit, bring vaccine card"
                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#E86A10] hover:bg-[#d45e0d] disabled:opacity-60 text-white font-medium text-sm py-3 rounded-full transition-colors shadow"
            >
              {submitting ? 'Sending Request...' : 'Request Pay-at-Clinic Slot'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}