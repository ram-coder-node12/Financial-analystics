import axios from 'axios';

const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest';

export const fetchExchangeRate = async (baseCurrency = 'INR') => {
  try {
    const response = await axios.get(`${EXCHANGE_API_URL}/${baseCurrency}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    throw error;
  }
};
