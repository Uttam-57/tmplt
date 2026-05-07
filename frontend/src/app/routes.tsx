import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { DashboardLayout } from '../shared/layouts/DashboardLayout';
import { AuthLayout } from '../shared/layouts/AuthLayout';
import KitchenSinkPage from '../pages/KitchenSinkPage';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        {/* <Route path="/login" element={<LoginPage />} /> */}
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/" element={<div className="text-2xl font-bold">Welcome to Dashboard</div>} />
        <Route path="/components" element={<KitchenSinkPage />} />
      </Route>
    </Routes>
  );
};
