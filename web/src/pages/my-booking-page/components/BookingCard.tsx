import { useMemo } from "react";
import { Booking, Vehicle } from "../../../types";
import StatusBadge from "./StatusBadge";

const BookingCard: React.FC<{
  booking: Booking;
  onCancel: (id: string) => Promise<void>;
  cancelling: boolean;
}> = ({ booking, onCancel, cancelling }) => {
  const dt = useMemo(
    () =>
      new Date(booking.startTime).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
    [booking.startTime]
  );

  return (
    <div className="group relative overflow-hidden rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 backdrop-blur-sm hover:shadow-lg hover:border-cyan-300 transition-all duration-300">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {(booking.vehicleId as Vehicle)?.name || 'Vehicle'}
            </h3>
            <StatusBadge status={booking.status} />
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Route</p>
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {booking.fromPincode} → {booking.toPincode}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Pickup</p>
                <p className="font-medium text-slate-900 dark:text-slate-100">{dt}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Specs</p>
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {('capacityKg' in (booking.vehicleId as Vehicle) && (booking as any).vehicleId?.capacityKg)
                    ? `${(booking as any).vehicle?.capacityKg?.toLocaleString?.() || (booking as any).vehicleId?.capacityKg} kg`
                    : '—'} • {('tyres' in (booking.vehicleId as Vehicle) && (booking as any).vehicleId?.tyres) ? `${(booking as any).vehicleId?.tyres} wheels` : '—'}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Booked on {new Date(booking.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
          </p>
        </div>

        <div className="md:ml-6 flex items-center gap-3">
          {booking.status !== 'cancelled' && booking.status !== 'completed' && (
            <button
              onClick={() => onCancel(booking._id)}
              disabled={cancelling}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
                bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700
                disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
            >
              {cancelling ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z" />
                  </svg>
                  Cancelling...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;