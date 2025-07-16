import axios from 'axios';

export const getAndStoreToken = async (email) => {
    const response = await axios.post('http://localhost:3000/jwt', { email });
    const token = response.data.token;
    localStorage.setItem('scholar-nest-x-token', token);
    return true;
};