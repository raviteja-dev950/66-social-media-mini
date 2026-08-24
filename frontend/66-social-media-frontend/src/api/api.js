import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:9596/api' });
export default api;