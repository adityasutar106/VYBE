/**
 * Compatibility facade re-exporting centralized API config and client.
 */
export { API_CONFIG, API_ENDPOINTS, STORAGE_KEYS, simulateNetworkDelay } from '../config/api';
export { apiClient, apiRequest, ApiError } from './apiClient';
