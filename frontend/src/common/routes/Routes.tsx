import {
  createBrowserRouter,
  Navigate,
} from 'react-router-dom';

import AppLayout from '../layout/AppLayout';

import BillsPage from '../../modules/bills/BillsPage';
import CustomersPage from '../../modules/customers/CustomersPage';
import InvoicePage from '../../modules/invoice/InvoicePage';
import ProductsPage from '../../modules/products/ProductsPage';
import SettingsPage from '../../modules/settings/SettingsPage';
import UnitsPage from '../../modules/units/UnitsPage';

const router =
  createBrowserRouter([
    {
      path: '/',
      element: (
        <Navigate
          to="/settings"
          replace
        />
      ),
    },
    {
      element: <AppLayout />,
      children: [
        {
          path: '/settings',
          element: <SettingsPage />,
        },
        {
          path: '/units',
          element: <UnitsPage />,
        },
        {
          path: '/products',
          element: <ProductsPage />,
        },
        {
          path: '/customers',
          element: <CustomersPage />,
        },
        {
          path: '/invoice',
          element: <InvoicePage />,
        },
        {
          path: '/bills',
          element: <BillsPage />,
        },
      ],
    },
  ]);

export default router;