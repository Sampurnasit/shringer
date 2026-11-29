import React from 'react';
import { Users, Award, Calendar, Phone, Mail } from 'lucide-react';
import { getCustomers } from '@/lib/data/store';

export const metadata = {
  title: 'Customer Directory & Loyalty Program | New Shringer Admin',
};

export default async function AdminCustomersPage() {
  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-pink-burgundy">Client Directory & Loyalty Tiers</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          View client visit history, membership status, and reward point balances.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-pink-blush shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-pink-blush/40 text-pink-burgundy font-semibold uppercase tracking-wider text-[11px] border-b border-pink-blush">
              <tr>
                <th className="py-3.5 px-6">Client Name</th>
                <th className="py-3.5 px-6">Phone & Email</th>
                <th className="py-3.5 px-6">Membership Tier</th>
                <th className="py-3.5 px-6">Points</th>
                <th className="py-3.5 px-6">Visits</th>
                <th className="py-3.5 px-6">Client Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-blush">
              {customers.map((cust) => (
                <tr key={cust.id} className="hover:bg-pink-blush/20 transition-colors">
                  <td className="py-4 px-6 font-bold text-pink-burgundy text-sm">{cust.full_name}</td>

                  <td className="py-4 px-6">
                    <span className="block text-pink-burgundy font-medium">{cust.phone}</span>
                    {cust.email && <span className="text-[11px] text-muted-foreground">{cust.email}</span>}
                  </td>

                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        cust.membership_tier === 'Platinum'
                          ? 'bg-pink-burgundy text-white border border-pink-primary'
                          : cust.membership_tier === 'Gold'
                          ? 'bg-pink-blush text-pink-burgundy border border-pink-rose/50'
                          : cust.membership_tier === 'Silver'
                          ? 'bg-slate-100 text-slate-800 border border-slate-200'
                          : 'bg-amber-100 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {cust.membership_tier}
                    </span>
                  </td>

                  <td className="py-4 px-6 font-bold text-pink-primary text-sm">
                    {cust.loyalty_points} Pts
                  </td>

                  <td className="py-4 px-6 font-semibold text-pink-burgundy">
                    {cust.total_visits} Visits
                  </td>

                  <td className="py-4 px-6 text-muted-foreground text-[11px]">
                    {cust.notes || '—'}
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
