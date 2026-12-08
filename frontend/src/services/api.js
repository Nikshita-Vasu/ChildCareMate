
import axios from 'axios';

const API_URL = 'https://child-care-mate-production.up.railway.app';

export const getUsers = () => axios.get(`${API_URL}/users`);
export const addUser = (user) => axios.post(`${API_URL}/users`, user);
