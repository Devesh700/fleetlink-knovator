import React from 'react';
import type { Vehicle } from '../../../types';

interface ResultsListProps {
  vehicles: Vehicle[];
  durationHours: number;
  onBook: (vehicle: Vehicle) => Promise<void>;
  booking: boolean;
}

const ResultsList: React.FC<ResultsListProps> = ({ 
  vehicles, 
  durationHours, 
  onBook, 
  booking 
}) => {
  if (vehicles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-24 h-24 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">No vehicles available</h3>
        <p className="text-slate-500 dark:text-slate-400 text-center max-w-md">
          Try a different time slot, reduce capacity, or pick an alternate route to see more options.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 text-sm text-slate-500">
          <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">• Different time slot</span>
          <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">• Lower capacity requirement</span>
          <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">• Different route</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="rounded-xl p-6 border border-cyan-200/60 dark:border-cyan-800/40 bg-gradient-to-r from-cyan-50 to-emerald-50 dark:from-cyan-950/40 dark:to-emerald-950/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Trip Summary</h3>
              <p className="text-slate-700 dark:text-slate-300">
                <span className="font-medium">{durationHours} hour{durationHours !== 1 ? 's' : ''}</span> estimated duration
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 text-sm font-medium px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
              {vehicles.length} Available
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid gap-4 md:gap-6">
        {vehicles.map((vehicle, index) => (
          <div 
            key={vehicle._id} 
            className="group relative overflow-hidden rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 backdrop-blur-sm hover:shadow-lg hover:border-cyan-300 transition-all duration-300"
          >
            {/* Gradient accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 mb-4 lg:mb-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-600 transition-colors">
                      {vehicle.name}
                    </h3>
                    <div className="flex items-center mt-1">
                      <span className="inline-flex items-center text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                        #{index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle specs */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {vehicle.capacityKg.toLocaleString()} kg
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Capacity</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{vehicle.tyres} wheels</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Configuration</p>
                    </div>
                  </div>
                </div>

                {/* Added date */}
                <div className="flex items-center text-xs text-slate-400">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Added {new Date(vehicle.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>
              </div>

              {/* Action button */}
              <div className="lg:ml-6">
                <button
                  onClick={() => onBook(vehicle)}
                  disabled={booking}
                  className="w-full lg:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
                    bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700
                    disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  {booking ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Booking...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Book Now
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsList;
