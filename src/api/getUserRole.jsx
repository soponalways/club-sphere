import axios from 'axios';

const getAuthHeader = () => {
    const token = localStorage.getItem('authToken');
    return { Authorization: `Bearer ${token}` };
};

export const getUserRole = async () => {
    try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/role`, {
            headers: getAuthHeader(),
        });
        return response.data.role; // Expected response: { role: 'admin' }
    } catch (error) {
        console.error("Error fetching user role:", error);
        return null;
    }
};
