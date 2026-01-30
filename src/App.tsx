import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';

// Placeholder pages
const Placeholder = () => <div className="p-10 text-center text-gray-500">Page content coming soon</div>;

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="nft-marketplace" element={<Placeholder />} />
          <Route path="tables" element={<Placeholder />} />
          <Route path="kanban" element={<Placeholder />} />
          <Route path="profile" element={<Placeholder />} />
          <Route path="sign-in" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;