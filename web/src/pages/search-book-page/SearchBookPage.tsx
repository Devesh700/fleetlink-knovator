import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { VehicleAPI, BookingAPI } from '../../services/api';
import Layout from '../../layout/Layout';
import SearchForm from './components/SearchForm';
import ResultsList from './components/ResultsList';
import type { Vehicle, SearchFormData, AvailabilityResponse } from '../../types';
import { getOrCreateCustomerId } from '../../services/utils';

const SearchBookPage: React.FC = () => {
  const [results, setResults] = useState<AvailabilityResponse>({
    vehicles: [],
    estimatedRideDurationHours: 0
  });
  const [searchCriteria, setSearchCriteria] = useState<SearchFormData | null>(null);
  const [searching, setSearching] = useState(false);
  const [booking, setBooking] = useState(false);

  const handleSearch = async (formData: SearchFormData) => {
    setSearching(true);
    try {
      const availabilityData = await VehicleAPI.getAvailable(formData);
      setResults(availabilityData);
      setSearchCriteria(formData);

      if (availabilityData.vehicles.length === 0) {
        toast('No vehicles available for the specified criteria', { icon: '📋' });
      } else {
        toast.success(`Found ${availabilityData.vehicles.length} available vehicle${availabilityData.vehicles.length !== 1 ? 's' : ''}`);
      }
    } catch (error: any) {
      const message = error.response?.data?.error?.message || error.message || 'Failed to search vehicles';
      toast.error(message);
      setResults({ vehicles: [], estimatedRideDurationHours: 0 });
    } finally {
      setSearching(false);
    }
  };

  const handleBookVehicle = async (vehicle: Vehicle) => {
    if (!searchCriteria) {
      toast.error('Search criteria not available');
      return;
    }
    setBooking(true);
    try {
      const bookingData = {
        vehicleId: vehicle._id,
        customerId: getOrCreateCustomerId(), 
        fromPincode: searchCriteria.fromPincode,
        toPincode: searchCriteria.toPincode,
        startTime: searchCriteria.startTime
      };

      const booking = await BookingAPI.create(bookingData);
      toast.success(`Successfully booked ${vehicle.name}!`);

      // Remove booked vehicle from results
      setResults(prev => ({
        ...prev,
        vehicles: prev.vehicles.filter(v => v._id !== vehicle._id)
      }));

      console.log('Booking created:', booking);
    } catch (error: any) {
      const message = error.response?.data?.error?.message || error.message || 'Failed to book vehicle';
      toast.error(message);
    } finally {
      setBooking(false);
    }
  };

  return (
    <Layout>
      <section className="max-w-5xl mx-auto space-y-8">
        <header>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Search &amp; Book Vehicles
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Find available vehicles by capacity, route, and pickup time, then book instantly.
          </p>
        </header>

        {/* The search form already includes its own themed card */}
        <SearchForm onSearch={handleSearch} loading={searching} />

        {(results.vehicles.length > 0 || searchCriteria) && (
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Available Vehicles
            </h3>
            <ResultsList
              vehicles={results.vehicles}
              durationHours={results.estimatedRideDurationHours}
              onBook={handleBookVehicle}
              booking={booking}
            />
          </section>
        )}
      </section>
    </Layout>
  );
};

export default SearchBookPage;
