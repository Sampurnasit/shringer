import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShoppingBag,
  Users,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import {
  getAppointments,
  getAllServicesAdmin,
  getAllProductsAdmin,
  getEnquiries,
  getCustomers,
} from '@/lib/data/store';

export const metadata = {
  title: 'Admin Dashboard Overview | New Shringer',
};

export default async function AdminDashboardOverview() {
  const appointments = await getAppointments();
  const services = await getAllServicesAdmin();
  const products = await getAllProductsAdmin();
  const enquiries = await getEnquiries();
  const customers = await getCustomers();

  const pendingAppointments = appointments.filter((a) => a.status === 'pending');
  const confirmedAppointments = appointments.filter((a) => a.status === 'confirmed');
  const completedAppointments = appointments.filter((a) => a.status === 'completed');

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-pink-rose/40 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-pink-burgundy">
            Welcome, Mrs. Anjali Basak
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Here is your salon's live schedule, customer bookings, and product status.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/appointments"
            className="bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors shadow-luxury flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Manage Appointments ({pendingAppointments.length} Pending)</span>
          </Link>
        </div>
      </div>

      {/* Key Metric KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-2xl border border-pink-rose/40 shadow-sm">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Pending Bookings</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          <p className="font-serif text-3xl font-bold text-amber-600 mt-2">
            {pendingAppointments.length}
          </p>
          <span className="text-[11px] text-muted-foreground mt-1 block">Requires review</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-pink-rose/40 shadow-sm">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Confirmed Visits</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-serif text-3xl font-bold text-emerald-600 mt-2">
            {confirmedAppointments.length}
          </p>
          <span className="text-[11px] text-muted-foreground mt-1 block">Scheduled on calendar</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-pink-rose/40 shadow-sm">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Active Services</span>
            <Sparkles className="w-4 h-4 text-pink-primary" />
          </div>
          <p className="font-serif text-3xl font-bold text-pink-burgundy mt-2">
            {services.length}
          </p>
          <span className="text-[11px] text-muted-foreground mt-1 block">Across 6 categories</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-pink-rose/40 shadow-sm">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Client Enquiries</span>
            <Users className="w-4 h-4 text-pink-deep" />
          </div>
          <p className="font-serif text-3xl font-bold text-pink-burgundy mt-2">
            {enquiries.length}
          </p>
          <span className="text-[11px] text-muted-foreground mt-1 block">Bridal & general</span>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-3xl border border-pink-rose/40 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-pink-rose/40 flex justify-between items-center">
          <div>
            <h3 className="font-serif text-xl font-bold text-pink-burgundy">Recent Appointment Requests</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Latest client submissions through the online booking system.
            </p>
          </div>
          <Link
            href="/admin/appointments"
            className="text-xs font-semibold text-pink-primary hover:text-pink-deep flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-pink-blush/60 text-pink-burgundy font-semibold uppercase tracking-wider text-[11px] border-b border-pink-rose/40">
              <tr>
                <th className="py-3 px-6">Reference</th>
                <th className="py-3 px-6">Client Name</th>
                <th className="py-3 px-6">Service</th>
                <th className="py-3 px-6">Date & Slot</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-rose/30">
              {appointments.slice(0, 6).map((apt) => (
                <tr key={apt.id} className="hover:bg-pink-blush/20 transition-colors">
                  <td className="py-4 px-6 font-mono font-bold text-pink-burgundy">{apt.booking_reference}</td>
                  <td className="py-4 px-6">
                    <span className="font-semibold text-pink-burgundy block">{apt.customer_name}</span>
                    <span className="text-muted-foreground text-[11px]">{apt.customer_phone}</span>
                  </td>
                  <td className="py-4 px-6">{apt.service_name}</td>
                  <td className="py-4 px-6">
                    <span className="block font-medium">{apt.preferred_date}</span>
                    <span className="text-muted-foreground text-[11px]">{apt.preferred_time_slot}</span>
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
                  <td className="py-4 px-6 text-right">
                    <Link
                      href="/admin/appointments"
                      className="text-xs font-semibold text-pink-primary hover:underline"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
