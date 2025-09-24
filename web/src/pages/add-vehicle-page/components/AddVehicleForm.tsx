// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import toast from 'react-hot-toast';
// import { VehicleAPI } from '../../services/api';
// import type { VehicleFormData } from '../../types';

// const AddVehicleForm: React.FC = () => {
//   const [loading, setLoading] = useState(false);
//   const { 
//     register, 
//     handleSubmit, 
//     reset, 
//     formState: { errors, isValid },
//     watch
//   } = useForm<VehicleFormData>({ mode: 'onChange' });

//   const watchedValues = watch();

//   const onSubmit = async (data: VehicleFormData) => {
//     setLoading(true);
//     try {
//       const vehicle = await VehicleAPI.create(data);
//       toast.success(
//         <div>
//           <p className="font-semibold">Vehicle Added Successfully!</p>
//           <p className="text-sm">{vehicle.name} is now available for booking</p>
//         </div>,
//         { duration: 4000 }
//       );
//       reset();
//     } catch (error: any) {
//       const message = error.response?.data?.error?.message || error.message || 'Failed to add vehicle';
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-100">
//         <h3 className="text-lg font-semibold text-gray-900 flex items-center">
//           <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
//             <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//             </svg>
//           </div>
//           Add New Vehicle
//         </h3>
//         <p className="text-sm text-gray-600 mt-1">Expand your fleet with a new logistics vehicle</p>
//       </div>

//       <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
//         {/* Vehicle Name */}
//         <div className="space-y-2">
//           <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
//             <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
//             </svg>
//             Vehicle Name
//             <span className="text-red-500 ml-1">*</span>
//           </label>
//           <input
//             {...register('name', { 
//               required: 'Vehicle name is required',
//               minLength: { value: 2, message: 'Name must be at least 2 characters' },
//               maxLength: { value: 100, message: 'Name cannot exceed 100 characters' },
//               pattern: { 
//                 value: /^[a-zA-Z0-9\s\-_]+$/, 
//                 message: 'Name can only contain letters, numbers, spaces, hyphens, and underscores' 
//               }
//             })}
//             type="text"
//             placeholder="e.g., Tata Ace, Mahindra Bolero Pickup"
//             className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${
//               errors.name 
//                 ? 'border-red-300 focus:ring-red-500' 
//                 : watchedValues.name 
//                 ? 'border-green-300 focus:ring-blue-500 focus:border-blue-300' 
//                 : 'border-gray-200 focus:ring-blue-500 focus:border-blue-300'
//             }`}
//           />
//           {errors.name && (
//             <div className="flex items-center text-red-600 text-sm mt-1">
//               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               {errors.name.message}
//             </div>
//           )}
//           {watchedValues.name && !errors.name && (
//             <div className="flex items-center text-green-600 text-sm mt-1">
//               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//               Looks good!
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Capacity */}
//           <div className="space-y-2">
//             <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
//               <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
//               </svg>
//               Load Capacity
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 {...register('capacityKg', { 
//                   required: 'Capacity is required',
//                   min: { value: 50, message: 'Minimum capacity is 50 kg' },
//                   max: { value: 50000, message: 'Maximum capacity is 50,000 kg' },
//                   valueAsNumber: true
//                 })}
//                 type="number"
//                 placeholder="1000"
//                 step="50"
//                 className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${
//                   errors.capacityKg 
//                     ? 'border-red-300 focus:ring-red-500' 
//                     : watchedValues.capacityKg 
//                     ? 'border-green-300 focus:ring-orange-500 focus:border-orange-300' 
//                     : 'border-gray-200 focus:ring-orange-500 focus:border-orange-300'
//                 }`}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-4">
//                 <span className="text-sm text-gray-400 font-medium">kg</span>
//               </div>
//             </div>
//             {errors.capacityKg && (
//               <div className="flex items-center text-red-600 text-sm mt-1">
//                 <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//                 {errors.capacityKg.message}
//               </div>
//             )}
//             {watchedValues.capacityKg && !errors.capacityKg && (
//               <div className="text-sm text-gray-500">
//                 {watchedValues.capacityKg < 1000 ? '🏍️ Small vehicle' : 
//                  watchedValues.capacityKg < 3000 ? '🚐 Medium vehicle' : 
//                  watchedValues.capacityKg < 10000 ? '🚚 Large vehicle' : '🚛 Heavy truck'}
//               </div>
//             )}
//           </div>

//           {/* Number of Tyres */}
//           <div className="space-y-2">
//             <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
//               <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               Number of Wheels
//               <span className="text-red-500 ml-1">*</span>
//             </label>
//             <select
//               {...register('tyres', { 
//                 required: 'Number of tyres is required',
//                 min: { value: 2, message: 'Must have at least 2 tyres' },
//                 max: { value: 18, message: 'Cannot have more than 18 tyres' },
//                 valueAsNumber: true
//               })}
//               className={`w-full px-4 py-3 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-all duration-200 ${
//                 errors.tyres 
//                   ? 'border-red-300 focus:ring-red-500' 
//                   : watchedValues.tyres 
//                   ? 'border-green-300 focus:ring-purple-500 focus:border-purple-300' 
//                   : 'border-gray-200 focus:ring-purple-500 focus:border-purple-300'
//               }`}
//             >
//               <option value="">Select wheel count</option>
//               <option value="2">2 wheels (Bike/Scooter)</option>
//               <option value="3">3 wheels (Auto/Rickshaw)</option>
//               <option value="4">4 wheels (Car/Small Van)</option>
//               <option value="6">6 wheels (Medium Truck)</option>
//               <option value="8">8 wheels (Large Truck)</option>
//               <option value="10">10 wheels (Heavy Truck)</option>
//               <option value="12">12 wheels (Multi-axle)</option>
//               <option value="14">14 wheels (Trailer)</option>
//               <option value="16">16 wheels (Long Trailer)</option>
//               <option value="18">18 wheels (Semi Trailer)</option>
//             </select>
//             {errors.tyres && (
//               <div className="flex items-center text-red-600 text-sm mt-1">
//                 <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//                 {errors.tyres.message}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Preview Card */}
//         {watchedValues.name && watchedValues.capacityKg && watchedValues.tyres && !Object.keys(errors).length && (
//           <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 space-y-2">
//             <h4 className="text-sm font-semibold text-green-800 flex items-center">
//               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//               </svg>
//               Vehicle Preview
//             </h4>
//             <div className="text-green-700">
//               <p className="font-medium">{watchedValues.name}</p>
//               <p className="text-sm">
//                 {watchedValues.capacityKg?.toLocaleString()} kg capacity • {watchedValues.tyres} wheels
//               </p>
//             </div>
//           </div>
//         )}

//         {/* Submit Button */}
//         <div className="pt-2">
//           <button
//             type="submit"
//             disabled={loading || !isValid}
//             className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//           >
//             {loading ? (
//               <>
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Adding Vehicle...
//               </>
//             ) : (
//               <>
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//                 Add Vehicle to Fleet
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddVehicleForm;





import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { VehicleAPI } from '../../../services/api';
import type { VehicleFormData } from '../../../types';

const AddVehicleForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { 
    register, 
    handleSubmit, 
    reset, 
    formState: { errors, isValid },
    watch
  } = useForm<VehicleFormData>({ mode: 'onChange' });

  const watchedValues = watch();

  const onSubmit = async (data: VehicleFormData) => {
    setLoading(true);
    try {
      const vehicle = await VehicleAPI.create(data);
      toast.success(
        <div>
          <p className="font-semibold">Vehicle Added Successfully!</p>
          <p className="text-sm">{vehicle.name} is now available for booking</p>
        </div>,
        { duration: 4000 }
      );
      reset();
    } catch (error: any) {
      const message = error.response?.data?.error?.message || error.message || 'Failed to add vehicle';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-600/10 via-fuchsia-600/10 to-cyan-600/10">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center">
          <div className="w-9 h-9 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-4.5 h-4.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          Add New Vehicle
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Expand your fleet with a streamlined entry experience</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
        {/* Vehicle Name */}
        <div className="space-y-2">
          <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
            <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            Vehicle Name <span className="text-rose-500 ml-1">*</span>
          </label>
          <input
            {...register('name', { 
              required: 'Vehicle name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
              maxLength: { value: 100, message: 'Name cannot exceed 100 characters' },
              pattern: { 
                value: /^[a-zA-Z0-9\s\-_]+$/, 
                message: 'Name can only contain letters, numbers, spaces, hyphens, and underscores' 
              }
            })}
            type="text"
            placeholder="e.g., Tata Ace, Mahindra Bolero Pickup"
            className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
              ${errors.name 
                ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                : watchedValues.name 
                ? 'border-slate-200 ring-slate-200 focus:ring-indigo-300 focus:border-indigo-500'
                : 'border-slate-200 ring-slate-200 focus:ring-indigo-300 focus:border-indigo-500'
              }`}
          />
          {errors.name && (
            <div className="flex items-center text-rose-600 text-sm mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {errors.name.message}
            </div>
          )}
          {watchedValues.name && !errors.name && (
            <div className="flex items-center text-emerald-700 dark:text-emerald-400 text-sm mt-1">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Looks good!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Capacity */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Load Capacity <span className="text-rose-500 ml-1">*</span>
            </label>
            <div className="relative">
              <input
                {...register('capacityKg', { 
                  required: 'Capacity is required',
                  min: { value: 50, message: 'Minimum capacity is 50 kg' },
                  max: { value: 50000, message: 'Maximum capacity is 50,000 kg' },
                  valueAsNumber: true
                })}
                type="number"
                placeholder="1000"
                step="50"
                className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 text-white backdrop-blur-sm border ring-1 transition-all duration-200 placeholder-slate-400
                  ${errors.capacityKg 
                    ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                    : watchedValues.capacityKg 
                    ? 'border-slate-200 ring-slate-200 focus:ring-amber-300 focus:border-amber-500' 
                    : 'border-slate-200 ring-slate-200 focus:ring-amber-300 focus:border-amber-500'
                  }`}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <span className="text-sm text-slate-400 font-medium">kg</span>
              </div>
            </div>
            {errors.capacityKg && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.capacityKg.message}
              </div>
            )}
            {watchedValues.capacityKg && !errors.capacityKg && (
              <div className="text-sm text-slate-500">
                {watchedValues.capacityKg < 1000 ? '🏍️ Small vehicle' : 
                 watchedValues.capacityKg < 3000 ? '🚐 Medium vehicle' : 
                 watchedValues.capacityKg < 10000 ? '🚚 Large vehicle' : '🚛 Heavy truck'}
              </div>
            )}
          </div>

          {/* Number of Tyres */}
          <div className="space-y-2">
            <label className="flex items-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
              <svg className="w-4 h-4 mr-2 text-fuchsia-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Number of Wheels <span className="text-rose-500 ml-1">*</span>
            </label>
            <select
              {...register('tyres', { 
                required: 'Number of tyres is required',
                min: { value: 2, message: 'Must have at least 2 tyres' },
                max: { value: 18, message: 'Cannot have more than 18 tyres' },
                valueAsNumber: true
              })}
              className={`w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/60 text-white backdrop-blur-sm border ring-1 transition-all duration-200
                ${errors.tyres 
                  ? 'border-rose-300 ring-rose-200 focus:ring-rose-300 focus:border-rose-400' 
                  : watchedValues.tyres 
                  ? 'border-slate-200 ring-slate-200 focus:ring-fuchsia-300 focus:border-fuchsia-500' 
                  : 'border-slate-200 ring-slate-200 focus:ring-fuchsia-300 focus:border-fuchsia-500'
                }`}
            >
              <option value="">Select wheel count</option>
              <option value="2">2 wheels (Bike/Scooter)</option>
              <option value="3">3 wheels (Auto/Rickshaw)</option>
              <option value="4">4 wheels (Car/Small Van)</option>
              <option value="6">6 wheels (Medium Truck)</option>
              <option value="8">8 wheels (Large Truck)</option>
              <option value="10">10 wheels (Heavy Truck)</option>
              <option value="12">12 wheels (Multi-axle)</option>
              <option value="14">14 wheels (Trailer)</option>
              <option value="16">16 wheels (Long Trailer)</option>
              <option value="18">18 wheels (Semi Trailer)</option>
            </select>
            {errors.tyres && (
              <div className="flex items-center text-rose-600 text-sm mt-1">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.tyres.message}
              </div>
            )}
          </div>
        </div>

        {/* Preview Card */}
        {watchedValues.name && watchedValues.capacityKg && watchedValues.tyres && !Object.keys(errors).length && (
          <div className="border border-emerald-300/40 bg-emerald-500/5 rounded-xl p-4 space-y-2">
            <h4 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Vehicle Preview
            </h4>
            <div className="text-emerald-800 dark:text-emerald-300">
              <p className="font-medium">{watchedValues.name}</p>
              <p className="text-sm">
                {watchedValues.capacityKg?.toLocaleString()} kg capacity • {watchedValues.tyres} wheels
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading || !isValid}
            className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
              bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:from-indigo-700 hover:to-fuchsia-700
              disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Adding Vehicle...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Vehicle to Fleet
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVehicleForm;
