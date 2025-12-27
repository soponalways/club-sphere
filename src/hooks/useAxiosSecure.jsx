import axios from 'axios';
import { useNavigate } from 'react-router';
import useAuth from './useAuth';

const axiosSecure = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    withCredentials: true, // This is important for sending cookies
});

const clearCookies = async () => {
    // Clear cookies logic here
    await axiosSecure.post('/logout', {}, { withCredentials: true });
}

const useAxiosSecure = () => {
    const { logOut } = useAuth(); 
    const navigate = useNavigate();

    axiosSecure.interceptors.request.use(config => {
        const token = localStorage.getItem("authToken"); 
        console.log({tokenONAxiosSecure: token});
        config.headers.Authorization = token; 
        return config;
    }, error => {
        return Promise.reject(error);
    })

    axiosSecure.interceptors.response.use(res => {
        return res;
    }, error => {
        const status = error.status;
        if (status === 403) {
            navigate('/forbidden');
        }
        else if (status === 401) {
            logOut()
                .then(async () => {
                    navigate('/login')
                    await clearCookies();
                    console.log('User logged out due to unauthorized access');
                })
                .catch(() => { })
        }

        return Promise.reject(error);
    })


    return axiosSecure;
};

export default useAxiosSecure;