import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5000/api', // make sure the port matches your backend
  withCredentials: true,
});
