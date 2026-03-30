import axios from 'axios';

// Mock some delay for better visual during development
const SLEEP_MS = 800;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// For Case Study purpose, I'll implement a mock service layer that uses local storage 
// but is structured like a real Axios integration.

export default api;
export { sleep, SLEEP_MS };
