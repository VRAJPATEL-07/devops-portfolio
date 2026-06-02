

import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
	timeout: 15000,
	headers: {
		'Content-Type': 'application/json'
	}
});

export const setAuthToken = (token) => {
	if (token) {
		api.defaults.headers.common.Authorization = `Bearer ${token}`;
		return;
	}

	delete api.defaults.headers.common.Authorization;
};

export default api;


