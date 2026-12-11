import { API_ENDPOINTS, simulateNetworkDelay } from './api';

const AUTH_USER_KEY = 'vybe_mock_user';
const AUTH_TOKEN_KEY = 'vybe_auth_token';
const REGISTERED_USERS_KEY = 'vybe_registered_users';

const DEFAULT_DEMO_USER = {
  id: 'usr-01',
  fullName: 'Aditya Sharma',
  email: 'aditya@vybe.demo',
  phone: '+91 98204 51120',
  city: 'Mumbai',
  memberSince: '2026',
  bio: 'Electronic music enthusiast, product builder, and frequent summit attendee.',
  preferences: ['Music', 'Festivals', 'Technology', 'Arts & Culture'],
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
};

function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Auth Service (Mock Authentication)
 * Proposed backend endpoints:
 *   POST /api/auth/login
 *   POST /api/auth/register
 */
export const authService = {
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async login({ email, password, rememberMe = true }) {
    void API_ENDPOINTS.AUTH_LOGIN;
    await simulateNetworkDelay(350);

    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const registered = getRegisteredUsers();
    const foundRegistered = registered.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (foundRegistered) {
      if (foundRegistered.password !== password) {
        throw new Error('Incorrect password. Please try again.');
      }
      const { password: _pw, ...safeUser } = foundRegistered;
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(safeUser));
      localStorage.setItem(AUTH_TOKEN_KEY, `mock-jwt-${safeUser.id}`);
      return safeUser;
    }

    // Allow demo credentials OR any valid email + >=6 char password in mock preview mode
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const user =
      normalizedEmail === DEFAULT_DEMO_USER.email
        ? DEFAULT_DEMO_USER
        : {
            ...DEFAULT_DEMO_USER,
            id: `usr-${Date.now()}`,
            fullName: email
              .split('@')[0]
              .replace(/[._-]/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()),
            email: normalizedEmail,
          };

    const storage = rememberMe ? localStorage : localStorage;
    storage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    storage.setItem(AUTH_TOKEN_KEY, `mock-jwt-${user.id}`);
    return user;
  },

  async register({ fullName, email, phone, password }) {
    void API_ENDPOINTS.AUTH_REGISTER;
    await simulateNetworkDelay(400);

    const normalizedEmail = email.trim().toLowerCase();
    const existing = getRegisteredUsers();

    if (existing.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      city: 'Mumbai',
      memberSince: '2026',
      bio: 'Exploring extraordinary live experiences on VYBE.',
      preferences: ['Music', 'Festivals', 'Technology'],
      avatar: DEFAULT_DEMO_USER.avatar,
      password,
    };

    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...existing, newUser]));
    const { password: _pw, ...safeUser } = newUser;
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(safeUser));
    localStorage.setItem(AUTH_TOKEN_KEY, `mock-jwt-${safeUser.id}`);
    return safeUser;
  },

  async requestPasswordReset(email) {
    await simulateNetworkDelay(300);
    if (!email || !email.includes('@')) {
      throw new Error('Enter a valid email address.');
    }
    return {
      sent: true,
      message: `Mock reset instructions prepared for ${email}. (No email server connected in frontend preview.)`,
    };
  },

  logout() {
    localStorage.removeItem(AUTH_USER_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },
};
