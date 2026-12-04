export type UserRole = 'admin' | 'customer' | 'printing_industry';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone?: string;
  company?: string;
  address?: string;
  registrationDate: string;
  // Customer specific
  preferences?: string[];
  // Printing industry specific
  wasteType?: string;
  monthlyVolume?: string;
  licenseNumber?: string;
}

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'admin@reeroot.com': {
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@reeroot.com',
      role: 'admin',
      name: 'Admin User',
      phone: '+1234567890',
      registrationDate: new Date().toISOString(),
    }
  },
  'customer@demo.com': {
    password: 'customer123',
    user: {
      id: '2',
      email: 'customer@demo.com',
      role: 'customer',
      name: 'Demo Customer',
      phone: '+1234567891',
      address: '123 Main St, City, Country',
      registrationDate: new Date().toISOString(),
      preferences: ['organic', 'sustainable'],
    }
  },
  'industry@demo.com': {
    password: 'industry123',
    user: {
      id: '3',
      email: 'industry@demo.com',
      role: 'printing_industry',
      name: 'Demo Industry User',
      phone: '+1234567892',
      company: 'Print Co.',
      address: '456 Industrial Ave, City, Country',
      registrationDate: new Date().toISOString(),
      wasteType: 'Paper waste from offset printing',
      monthlyVolume: '500-1000 kg',
      licenseNumber: 'IND-2024-001',
    }
  }
};

export const authService = {
  login: (email: string, password: string, role: UserRole): { success: boolean; user?: User; error?: string } => {
    const userData = DEMO_USERS[email.toLowerCase()];

    if (!userData) {
      return { success: false, error: 'Invalid email or password' };
    }

    if (userData.password !== password) {
      return { success: false, error: 'Invalid email or password' };
    }

    if (userData.user.role !== role) {
      return { success: false, error: `This account is not registered as ${role}` };
    }

    return { success: true, user: userData.user };
  },

  register: (userData: Omit<User, 'id' | 'registrationDate'>, password: string): { success: boolean; user?: User; error?: string } => {
    // Check if user already exists
    if (DEMO_USERS[userData.email.toLowerCase()]) {
      return { success: false, error: 'An account with this email already exists' };
    }

    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      registrationDate: new Date().toISOString(),
    };

    // In a real app, this would save to a database
    DEMO_USERS[userData.email.toLowerCase()] = {
      password,
      user: newUser,
    };

    return { success: true, user: newUser };
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('isAuthenticated', 'true');
    } else {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('isAuthenticated');
    }
  },

  updateProfile: (updates: Partial<User>): { success: boolean; user?: User; error?: string } => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      return { success: false, error: 'No user logged in' };
    }

    const updatedUser = { ...currentUser, ...updates };
    authService.setCurrentUser(updatedUser);

    // Update in DEMO_USERS as well
    const userData = DEMO_USERS[currentUser.email.toLowerCase()];
    if (userData) {
      userData.user = updatedUser;
    }

    return { success: true, user: updatedUser };
  },

  logout: () => {
    authService.setCurrentUser(null);
    localStorage.removeItem('rememberMe');
  }
};
