// api/client.js

import axios from 'axios';

// Get the base URL from environment variables.
// Temel URL'i ortam değişkenlerinden al.
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

// Create an axios instance with default config.
// Varsayılan ayarlarla bir axios örneği oluştur.
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // Wait max 10 seconds. -> Maksimum 10 saniye bekle.
});