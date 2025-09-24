import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import Layout from '../../layout/Layout';
import { Booking } from '../../types';
import { BookingAPI } from '../../services/api';
import BookingCard from './components/BookingCard';
import { getOrCreateCustomerId } from '../../services/utils';

const MyBookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const customerId = useMemo(getOrCreateCustomerId, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await (BookingAPI).listByCustomerId?.(customerId);
      setBookings(data.bookings || []);
    } catch (error: any) {
      const message = error?.response?.data?.error?.message || error.message || 'Failed to load bookings';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id: string) => {
    setCancellingId(id);
    try {
      await (BookingAPI).cancel?.(id,customerId);
      setBookings(prev => prev.map(b => (b._id === id ? { ...b, status: 'cancelled' } as Booking : b)));
      toast.success('Booking cancelled');
    } catch (error: any) {
      const message = error?.response?.data?.error?.message || error.message || 'Failed to cancel booking';
      toast.error(message);
    } finally {
      setCancellingId(null);
    }
  };

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerId]);

  return (
    <Layout>
      <section className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              My Bookings
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Review upcoming trips, manage reservations, and track status.
            </p>
          </div>
          <div>
            <button
              onClick={fetchBookings}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
                bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700
                focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582M20 20v-5h-.581M5 9a7 7 0 0014 0M5 15a7 7 0 0014 0" />
              </svg>
              Refresh
            </button>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-10 w-10 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
              No bookings yet
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-center max-w-md">
              Book a vehicle to see it listed here with status and trip details.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:gap-6">
            {bookings.map((b) => (
              <BookingCard
                key={b._id}
                booking={b}
                cancelling={cancellingId === b._id}
                onCancel={cancelBooking}
              />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default MyBookingsPage;
