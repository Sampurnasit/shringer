'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertCircle,
  Filter,
  Search,
  MessageCircle,
  Check,
} from 'lucide-react';
import { Appointment, AppointmentStatus } from '@/types/database';
import { getWhatsAppUrl } from '@/lib/utils';

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Reschedule Modal State
  const [reschedulingApt, setReschedulingApt] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState('');

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/appointments');
      const data = await res.json();
      if (data.success) {
        setAppointments(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusChange = async (id: string, status: AppointmentStatus, adminNotes?: string) => {
    try {
      const res = await fetch('/api/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, admin_notes: adminNotes }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`Appointment marked as ${status}.`);
        setTimeout(() => setActionMessage(null), 3000);
        fetchAppointments();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reschedulingApt || !newDate || !newTimeSlot) return;

    try {
      const res = await fetch('/api/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: reschedulingApt.id,
          action: 'reschedule',
          new_date: newDate,
          new_slot: newTimeSlot,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`Appointment successfully rescheduled to ${newDate} at ${newTimeSlot}.`);
        setTimeout(() => setActionMessage(null), 3000);
        setReschedulingApt(null);
        fetchAppointments();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredAppointments = appointments.filter((apt) => {
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    const matchesQuery =
      apt.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.customer_phone.includes(searchQuery) ||
      apt.booking_reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Appointment Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Review, approve, reschedule or complete client bookings.
          </p>
        </div>

        <button
          onClick={fetchAppointments}
          className="text-xs font-semibold text-pink-burgundy bg-white border border-pink-rose/40 px-4 py-2 rounded-full hover:bg-pink-blush flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Refresh List</span>
        </button>
      </div>

      {actionMessage && (
        <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-pink-rose/40 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled', 'rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-semibold capitalize whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-pink-primary text-white shadow-sm'
                  : 'bg-pink-blush text-pink-burgundy hover:bg-pink-rose/30 border border-pink-rose/40'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search by name, phone, ref..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full border border-pink-rose/40 text-xs bg-pink-bg/40 focus:outline-none focus:border-pink-primary text-pink-burgundy font-medium"
          />
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-3xl border border-pink-rose/40 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-pink-blush/60 text-pink-burgundy font-semibold uppercase tracking-wider text-[11px] border-b border-pink-rose/40">
              <tr>
                <th className="py-3.5 px-6">Ref & Date</th>
                <th className="py-3.5 px-6">Client Info</th>
                <th className="py-3.5 px-6">Service & Slot</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Notes</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-rose/30">
              {filteredAppointments.map((apt) => {
                const whatsappClientMsg = `Hello ${apt.customer_name}, this is New Shringer Ladies Salon Kolkata. Regarding your booking (${apt.booking_reference}) on ${apt.preferred_date} at ${apt.preferred_time_slot}: Your appointment is confirmed! Please let us know if you need directions or have any questions.`;
                const whatsappUrl = getWhatsAppUrl(apt.customer_phone, whatsappClientMsg);

                return (
                  <tr key={apt.id} className="hover:bg-pink-blush/20 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-mono font-bold text-pink-burgundy block">{apt.booking_reference}</span>
                      <span className="text-[11px] text-muted-foreground">{apt.preferred_date}</span>
                    </td>

                    <td className="py-4 px-6">
                      <span className="font-bold text-pink-burgundy block">{apt.customer_name}</span>
                      <span className="text-muted-foreground text-[11px]">{apt.customer_phone}</span>
                      {apt.customer_email && (
                        <span className="text-muted-foreground text-[11px] block">{apt.customer_email}</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      <span className="font-semibold text-pink-burgundy block">{apt.service_name}</span>
                      <span className="text-pink-primary font-medium text-[11px] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-pink-primary" />
                        {apt.preferred_time_slot}
                      </span>
                    </td>

                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          apt.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : apt.status === 'pending'
                            ? 'bg-pink-blush text-pink-burgundy border border-pink-rose/50'
                            : apt.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {apt.status}
                      </span>
                    </td>

                    <td className="py-4 px-6 max-w-xs">
                      {apt.notes ? (
                        <p className="text-[11px] text-muted-foreground line-clamp-2 italic">
                          "{apt.notes}"
                        </p>
                      ) : (
                        <span className="text-[11px] text-muted-foreground/60">—</span>
                      )}
                      {apt.admin_notes && (
                        <p className="text-[10px] text-pink-deep font-semibold mt-1">
                          Admin: {apt.admin_notes}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {apt.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(apt.id, 'confirmed')}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-semibold transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusChange(apt.id, 'rejected')}
                              className="px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg text-[11px] font-semibold transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {apt.status === 'confirmed' && (
                          <button
                            onClick={() => handleStatusChange(apt.id, 'completed')}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-semibold transition-colors"
                          >
                            Complete
                          </button>
                        )}

                        <button
                          onClick={() => {
                            setReschedulingApt(apt);
                            setNewDate(apt.preferred_date);
                            setNewTimeSlot(apt.preferred_time_slot);
                          }}
                          className="px-2 py-1 border border-pink-blush hover:bg-pink-blush text-pink-burgundy rounded-lg text-[11px] font-medium transition-colors"
                        >
                          Reschedule
                        </button>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 bg-[#25D366] text-white rounded-lg hover:bg-[#20ba5a] transition-colors"
                          title="Contact client on WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">
                    No appointments match your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reschedule Modal */}
      {reschedulingApt && (
        <div className="fixed inset-0 z-50 bg-pink-burgundy/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-pink-blush animate-fadeIn">
            <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-1">
              Reschedule Appointment
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Client: <strong className="text-pink-burgundy">{reschedulingApt.customer_name}</strong> (Ref: {reschedulingApt.booking_reference})
            </p>

            <form onSubmit={handleRescheduleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  New Date *
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-pink-burgundy uppercase tracking-wider mb-1">
                  New Time Slot *
                </label>
                <select
                  value={newTimeSlot}
                  onChange={(e) => setNewTimeSlot(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-blush bg-pink-bg/40 text-xs sm:text-sm focus:outline-none focus:border-pink-primary text-pink-burgundy"
                >
                  {[
                    '10:00 AM',
                    '11:00 AM',
                    '12:00 PM',
                    '01:00 PM',
                    '02:00 PM',
                    '03:00 PM',
                    '04:00 PM',
                    '05:00 PM',
                    '06:00 PM',
                    '07:00 PM',
                  ].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-pink-blush">
                <button
                  type="button"
                  onClick={() => setReschedulingApt(null)}
                  className="px-4 py-2 border border-pink-blush rounded-full text-xs font-semibold hover:bg-pink-blush text-pink-burgundy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-pink-primary text-white rounded-full text-xs font-semibold hover:bg-pink-deep shadow-luxury"
                >
                  Save Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
