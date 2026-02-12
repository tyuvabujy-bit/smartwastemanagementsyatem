export const ROLES = {
  ADMIN: 'admin',
  RECYCLER: 'recycler',
  USER: 'user',
  GUEST: 'guest',
};

export const REQUEST_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  PICKED_UP: 'picked_up',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const EWASTE_CATEGORIES = [
  { id: 1, name: 'Electronics', icon: '💻' },
  { id: 2, name: 'Appliances', icon: '🔌' },
  { id: 3, name: 'Batteries', icon: '🔋' },
  { id: 4, name: 'Mobile Phones', icon: '📱' },
  { id: 5, name: 'Computers', icon: '⌨️' },
  { id: 6, name: 'Other', icon: '🛠️' },
];

export const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  assigned: 'bg-blue-100 text-blue-800',
  picked_up: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};
