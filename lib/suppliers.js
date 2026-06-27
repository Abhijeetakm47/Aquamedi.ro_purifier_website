export const SUPPLIERS = {
  1: {
    id: 1,
    name: 'Aquamedi',
    location: 'Patna, Bihar',
    phone: '+91 9534813159',
    email: 'info@aquamedi.in',
    verified: true,
  },
  2: {
    id: 2,
    name: 'Grand Forest',
    location: 'India',
    phone: '+91 9801613843',
    verified: true,
  },
  3: {
    id: 3,
    name: 'Nexus',
    location: 'India',
    verified: true,
  },
  4: {
    id: 4,
    name: 'AQNQ',
    location: 'India',
    verified: true,
  },
};

export function getSupplierById(id) {
  return SUPPLIERS[id] || SUPPLIERS[1];
}
