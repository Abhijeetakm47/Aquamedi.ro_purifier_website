import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const B2B_AUTH_KEY = 'aquamedi_b2b_auth';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      registeredUsers: [],
      isLoggedIn: () => !!get().user,
      login: (email, password) => {
        const demoAccounts = [
          { email: 'buyer@aquamedi.in', password: 'buyer123', name: 'B2B Buyer', company: 'Aqua Traders Pvt Ltd', role: 'buyer' },
          { email: 'supplier@aquamedi.in', password: 'supplier123', name: 'Aquamedi Supplier', company: 'Aquamedi', role: 'supplier' },
        ];
        const registered = get().registeredUsers || [];
        const allAccounts = [...demoAccounts, ...registered];
        const match = allAccounts.find(
          (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
        );
        if (!match) return { success: false, error: 'Invalid email or password' };
        const { password: _, ...user } = match;
        set({ user });
        return { success: true, user };
      },
      register: (email, password, name, company, role = 'buyer') => {
        const demoAccounts = [
          { email: 'buyer@aquamedi.in' },
          { email: 'supplier@aquamedi.in' },
        ];
        const registered = get().registeredUsers || [];
        const emailLower = email.toLowerCase();
        
        const exists = 
          demoAccounts.some((a) => a.email.toLowerCase() === emailLower) ||
          registered.some((a) => a.email.toLowerCase() === emailLower);
          
        if (exists) {
          return { success: false, error: 'Email is already registered' };
        }
        
        const newUser = { email: emailLower, password, name, company, role };
        set({ registeredUsers: [...registered, newUser] });
        return { success: true };
      },
      logout: () => set({ user: null }),
      isSupplier: () => get().user?.role === 'supplier',
    }),
    { name: B2B_AUTH_KEY }
  )
);
