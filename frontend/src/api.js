import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const submitContactForm = (formData) => API.post('/contact', formData);
export const getAllContacts = () => API.get('/contacts');

export default API;