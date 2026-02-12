const BASE_URL = 'https://api.coingecko.com/api/v3';

export const getCoins = async (currency = 'usd', order = 'market_cap_desc', perPage = 100, page = 1) => {
    try {
        const response = await fetch(`${BASE_URL}/coins/markets?vs_currency=${currency}&order=${order}&per_page=${perPage}&page=${page}&sparkline=false`);
        if (!response.ok) throw new Error('Failed to fetch data');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export const getCoin = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/coins/${id}`);
        if (!response.ok) throw new Error('Failed to fetch coin data');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export const getCoinHistory = async (id, currency = 'usd', days = 1) => {
    try {
        const response = await fetch(`${BASE_URL}/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`);
        if (!response.ok) throw new Error('Failed to fetch coin history');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};
