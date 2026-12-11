import { SEED_DEMO_USER } from '../data/seedBookings.js';
import {
  API_CONFIG,
  API_ENDPOINTS,
  STORAGE_KEYS,
  simulateNetworkDelay,
} from '../config/api.js';
import { apiClient } from './apiClient.js';

function getRegisteredUsers() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REGISTERED_USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Authentication Service
 * Mode A: Simulated browser-local auth with demo account
 * Mode B: Live REST calls to POST /auth/login, POST /auth/register, POST /auth/forgot-password
 */
export const authService = {
  getCurrentUser() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      if (!raw || !token) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  async login({ email, password, rememberMe = true }, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }

    if (!useSeed) {
      const res = await apiClient.post(API_ENDPOINTS.AUTH_LOGIN, {
        email: email.trim().toLowerCase(),
        password,
        rememberMe,
      });
      const user = res?.user || res;
      const token = res?.token || res?.accessToken;
      if (!token) {
        throw new Error('Authentication response did not include an access token.');
      }
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
      return user;
    }

    await simulateNetworkDelay(280);
    const normalizedEmail = email.trim().toLowerCase();
    const registered = getRegisteredUsers();
    const foundRegistered = registered.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (foundRegistered) {
      if (foundRegistered.password !== password) {
        throw new Error('Incorrect password. Please try again.');
      }
      const { password: _pw, ...safeUser } = foundRegistered;
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(safeUser));
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, `mock-jwt-${safeUser.id}`);
      return safeUser;
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const user =
      normalizedEmail === SEED_DEMO_USER.email
        ? SEED_DEMO_USER
        : {
            ...SEED_DEMO_USER,
            id: `usr-${Date.now()}`,
            fullName: email
              .split('@')[0]
              .replace(/[._-]/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()),
            email: normalizedEmail,
          };

    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, `mock-jwt-${user.id}`);
    return user;
  },

  async register({ fullName, email, phone, password }, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!useSeed) {
      const res = await apiClient.post(API_ENDPOINTS.AUTH_REGISTER, {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
      });
      const user = res?.user || res;
      const token = res?.token || res?.accessToken;
      if (token) {
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
      }
      localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
      return user;
    }

    await simulateNetworkDelay(320);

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
      avatar: SEED_DEMO_USER.avatar,
      password,
    };

    localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify([...existing, newUser]));
    const { password: _pw, ...safeUser } = newUser;
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(safeUser));
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, `mock-jwt-${safeUser.id}`);
    return safeUser;
  },

  async requestPasswordReset(email, { seedOverride } = {}) {
    const useSeed = seedOverride ?? API_CONFIG.enableSeedData;

    if (!email || !email.includes('@')) {
      throw new Error('Enter a valid email address.');
    }

    if (!useSeed) {
      return apiClient.post(API_ENDPOINTS.AUTH_FORGOT_PASSWORD, {
        email: email.trim().toLowerCase(),
      });
    }

    await simulateNetworkDelay(260);
    return {
      sent: true,
      message: `Mock reset instructions prepared for ${email}. (No email server connected in seed mode.)`,
    };
  },

  logout() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },
};
