import axios from 'axios';
import { API_BASE_URL } from '../../config/api';
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY } from '../../config/language';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

  config.headers.set('Accept-Language', savedLanguage || DEFAULT_LANGUAGE);
  return config;
});
