import axios from 'axios';
import {API_URL} from '@env';

const httpClient = axios.create({
  baseURL: API_URL || 'https://dummyjson.com',
  headers: {'Content-Type': 'application/json'},
  timeout: 10_000,
});

export default httpClient;
