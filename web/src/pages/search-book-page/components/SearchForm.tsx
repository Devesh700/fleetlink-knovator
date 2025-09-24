import React from 'react';
import { useForm } from 'react-hook-form';
import type { SearchFormData } from '../../../types';

interface SearchFormProps {
  onSearch: (data: SearchFormData) => Promise<void>;
  loading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, loading }) => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    watch
  } = useForm<SearchFormData>();

  const onSubmit = async (data: SearchFormData) => {
    await onSearch(data);
  };

  const now = new Date();
  const minDateTime = now.toISOString().slice(0, 16);

  const watchedValues = watch();

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-600/10 via-cyan-600/10 to-blue-600/10">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
          <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4.5 h-4.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          Search Available Vehicles
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Find a vehicle that fits capacity, route, and timing with live validation
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Capacity Input */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Required Capacity
            </label>
            <div className="relative">
              <input
                {...register('capacityRequired', { 
                  required: 'Capacity is required',
                  min: { value: 1, message: 'Capacity must be at least 1 kg' },
                  max: { value: 50000, message: 'Maximum capacity is 50,000 kg' },
                  valueAsNumber: true
                })}
                type="number"
                placeholder="Enter capacity in kg"
                className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 dark:text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
                  ${errors.capacityRequired 
                    ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                    : 'border-slate-200 ring-slate-200 focus:ring-emerald-300 focus:border-emerald-500'
                  }`}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <span className="text-sm text-slate-400 font-medium">kg</span>
              </div>
            </div>
            {errors.capacityRequired && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.capacityRequired.message}
              </div>
            )}
          </div>

          {/* From Pincode */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              From Location
            </label>
            <input
              {...register('fromPincode', { 
                required: 'Starting pincode is required',
                pattern: { value: /^\d{6}$/, message: 'Must be exactly 6 digits' },
                validate: value => value !== watchedValues.toPincode || 'From and To locations must be different'
              })}
              type="text"
              placeholder="000000"
              maxLength={6}
              className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 dark:text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
                ${errors.fromPincode 
                  ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                  : 'border-slate-200 ring-slate-200 focus:ring-cyan-300 focus:border-cyan-500'
                }`}
            />
            {errors.fromPincode && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.fromPincode.message}
              </div>
            )}
          </div>

          {/* To Pincode */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-fuchsia-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              To Location
            </label>
            <input
              {...register('toPincode', { 
                required: 'Destination pincode is required',
                pattern: { value: /^\d{6}$/, message: 'Must be exactly 6 digits' },
                validate: value => value !== watchedValues.fromPincode || 'From and To locations must be different'
              })}
              type="text"
              placeholder="000000"
              maxLength={6}
              className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 dark:text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
                ${errors.toPincode 
                  ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                  : 'border-slate-200 ring-slate-200 focus:ring-fuchsia-300 focus:border-fuchsia-500'
                }`}
            />
            {errors.toPincode && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.toPincode.message}
              </div>
            )}
          </div>

          {/* Start Time */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pickup Time
            </label>
            <input
              {...register('startTime', { 
                required: 'Pickup time is required',
                validate: value => {
                  const selectedDate = new Date(value);
                  const now = new Date();
                  return selectedDate > now || 'Pickup time must be in the future';
                }
              })}
              type="datetime-local"
              min={minDateTime}
              className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 dark:text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
                ${errors.startTime 
                  ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                  : 'border-slate-200 ring-slate-200 focus:ring-indigo-300 focus:border-indigo-500'
                }`}
            />
            {errors.startTime && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.startTime.message}
              </div>
            )}
          </div>
        </div>

        {/* Search Button */}
        <div className="mt-8">
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
              bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700
              disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Searching Vehicles...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Available Vehicles
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
