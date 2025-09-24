
import React from 'react';
import Layout from '../../layout/Layout';
import AddVehicleForm from './components/AddVehicleForm';

const AddVehiclePage: React.FC = () => {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto">
        <header className="mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Add New Vehicle
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Expand the FleetLink inventory with a quick, validated entry flow.
          </p>
        </header>

        <AddVehicleForm />
      </section>
    </Layout>
  );
};

export default AddVehiclePage;
