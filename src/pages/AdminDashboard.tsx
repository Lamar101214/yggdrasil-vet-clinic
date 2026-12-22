import { useEffect, useState } from 'react';
import {
  Phone,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  Search,
  Users,
  RefreshCw,
  LogOut,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { YggdrasilLogo } from '../components/ui/YggdrasilLogo';
import type { AppointmentStatus } from '../types';

interface AdminDashboardProps {
  onBackToSite: () => void;
}

interface SupabaseAppointment {
  id: string;
  owner_name: string;
  phone: string;
  pet_species: string;
  service: string;
  preferred_date: string;
  status: AppointmentStatus;
  notes: string | null;
  created_at: string;
}

const STATUS_BADGE: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-blue-100 text-blue-800',
  cancelled: 'bg-gray-200 text-gray-600',
};

export function AdminDashboard({ onBackToSite }: AdminDashboardProps) {
  const [appointments, setAppointments] = useState<SupabaseAppointment[]>([]);
  const [filter, setFilter] = useState<'all' | AppointmentStatus>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');

    const { data, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    setLoading(false);
    
if (fetchError) {
      console.error('Supabase fetch error:', fetchError);
      setError(`Supabase error: ${fetchError.message}`);
      return;
    }
    setAppointments((data as SupabaseAppointment[]) || []);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id: string, status: AppointmentStatus) => {
    const { error: updateError } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);

    if (updateError) {
      setError('Could not update appointment status.');
      return;
    }

    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status } : apt))
    );
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onBackToSite();
  };

  const filtered = appointments.filter((apt) => {
    const matchesFilter = filter === 'all' || apt.status === filter;
    const matchesSearch =
      apt.owner_name.toLowerCase().includes(search.toLowerCase()) ||
      apt.pet_species.toLowerCase().includes(search.toLowerCase()) ||
      apt.service.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="min-h-screen bg-[#EFFDF0] text-gray-900">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#1a3d1a]/10 px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <YggdrasilLogo />
          <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-widest bg-[#1a3d1a] text-white px-2.5 py-1 rounded-full">
            Staff Admin
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchAppointments}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a3d1a] hover:text-[#E86A10] transition-colors"
            title="Refresh appointments"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a3d1a] hover:text-[#E86A10] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Website</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
        {/* Heading */}
        <div>
          <h1 className="font-serif-display text-3xl sm:text-4xl text-[#1a3d1a]">
            Appointments Queue
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Live database &bull; Call or text owners to confirm pay-at-clinic slots.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#1a3d1a]/10 shadow-sm">
            <div className="flex items-center justify-between text-amber-600 mb-2">
              <span className="text-xs font-medium uppercase tracking-wide">Pending</span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-3xl font-semibold text-[#1a3d1a]">{pendingCount}</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#1a3d1a]/10 shadow-sm">
            <div className="flex items-center justify-between text-emerald-600 mb-2">
              <span className="text-xs font-medium uppercase tracking-wide">Confirmed</span>
              <Calendar className="w-4 h-4" />
            </div>
            <p className="text-3xl font-semibold text-[#1a3d1a]">{confirmedCount}</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#1a3d1a]/10 shadow-sm">
            <div className="flex items-center justify-between text-blue-600 mb-2">
              <span className="text-xs font-medium uppercase tracking-wide">Completed</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-3xl font-semibold text-[#1a3d1a]">{completedCount}</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#1a3d1a]/10 shadow-sm">
            <div className="flex items-center justify-between text-[#1a3d1a] mb-2">
              <span className="text-xs font-medium uppercase tracking-wide">Total</span>
              <Users className="w-4 h-4" />
            </div>
            <p className="text-3xl font-semibold text-[#1a3d1a]">{appointments.length}</p>
          </div>
        </div>

        {/* Filter Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
                  filter === tab
                    ? 'bg-[#1a3d1a] text-white'
                    : 'bg-white text-gray-600 border border-[#1a3d1a]/10 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search owner, pet, service..."
              className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#1a3d1a]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#1a3d1a]"
            />
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-3xl border border-[#1a3d1a]/10 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#EFFDF0]/70 text-xs uppercase tracking-wider text-gray-600 border-b border-[#1a3d1a]/10">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Owner &amp; Contact</th>
                  <th className="py-3.5 px-5 font-semibold">Pet &amp; Service</th>
                  <th className="py-3.5 px-5 font-semibold">Preferred Date</th>
                  <th className="py-3.5 px-5 font-semibold">Status</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-gray-500">
                      Loading appointments...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-gray-500">
                      No appointments match this filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((apt) => (
                    <tr key={apt.id} className="hover:bg-[#EFFDF0]/30 transition-colors">
                      <td className="py-4 px-5">
                        <p className="font-semibold text-[#1a3d1a]">{apt.owner_name}</p>
                        <a
                          href={`tel:${apt.phone}`}
                          className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#E86A10] mt-0.5"
                        >
                          <Phone className="w-3 h-3" />
                          {apt.phone}
                        </a>
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-medium text-gray-800">{apt.service}</p>
                        <p className="text-xs text-gray-500">{apt.pet_species}</p>
                        {apt.notes && (
                          <p className="text-[11px] text-gray-400 italic mt-0.5">{apt.notes}</p>
                        )}
                      </td>
                      <td className="py-4 px-5 text-xs font-medium text-gray-700">
                        {apt.preferred_date}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block text-[11px] font-semibold capitalize px-2.5 py-1 rounded-full ${STATUS_BADGE[apt.status]}`}
                        >
                          {apt.status}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center justify-end gap-1.5">
                          {apt.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => updateStatus(apt.id, 'confirmed')}
                              className="px-3 py-1 rounded-full bg-[#1a3d1a] hover:bg-[#2a5a2a] text-white text-xs font-medium"
                            >
                              Confirm
                            </button>
                          )}
                          {apt.status === 'confirmed' && (
                            <button
                              type="button"
                              onClick={() => updateStatus(apt.id, 'completed')}
                              className="px-3 py-1 rounded-full bg-[#E86A10] hover:bg-[#d45e0d] text-white text-xs font-medium"
                            >
                              Complete
                            </button>
                          )}
                          {(apt.status === 'pending' || apt.status === 'confirmed') && (
                            <button
                              type="button"
                              onClick={() => updateStatus(apt.id, 'cancelled')}
                              className="p-1.5 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Cancel appointment"
                              aria-label="Cancel appointment"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}