import SettingsIcon from '@mui/icons-material/Settings';
import StraightenIcon from '@mui/icons-material/Straighten';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import DescriptionIcon from '@mui/icons-material/Description';

const sidebarItems = [
  {
    id: 1,
    title: 'Store Settings',
    path: '/settings',
    icon: SettingsIcon,
  },
  {
    id: 2,
    title: 'Units',
    path: '/units',
    icon: StraightenIcon,
  },
  {
    id: 3,
    title: 'Products',
    path: '/products',
    icon: Inventory2Icon,
  },
  {
    id: 4,
    title: 'Customers',
    path: '/customers',
    icon: PeopleIcon,
  },
  {
    id: 5,
    title: 'Invoice',
    path: '/invoice',
    icon: ReceiptLongIcon,
  },
  {
    id: 6,
    title: 'Bills',
    path: '/bills',
    icon: DescriptionIcon,
  },
];

export default sidebarItems;