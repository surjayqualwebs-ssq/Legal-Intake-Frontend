import axios from 'axios';

const mockApi = axios.create({
  baseURL: '/api', // Will use Mock Service Worker or MirageJS later
  timeout: 1000,
});

export default mockApi;
