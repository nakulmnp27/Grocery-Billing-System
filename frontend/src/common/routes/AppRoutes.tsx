import {
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';

import AppLayout from '../layout/AppLayout';

import BillsPage from '../../modules/bills/BillsPage';
import CustomersPage from '../../modules/customers/CustomersPage';
import InvoicePage from '../../modules/invoice/InvoicePage';
import ProductsPage from '../../modules/products/ProductsPage';
import SettingsPage from '../../modules/settings/SettingsPage';
import UnitsPage from '../../modules/units/UnitsPage';

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/settings" replace />}
      />

      <Route element={<AppLayout />}>
        <Route
          path="/settings"
          element={<SettingsPage />}
        />

        <Route
          path="/units"
          element={<UnitsPage />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/customers"
          element={<CustomersPage />}
        />

        <Route
          path="/invoice"
          element={<InvoicePage />}
        />

        <Route
          path="/bills"
          element={<BillsPage />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;