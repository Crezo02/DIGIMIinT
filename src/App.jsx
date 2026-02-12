import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { getCoins } from './services/api';
import CoinList from './components/CoinList';
import CoinPage from './components/CoinPage';
import SearchBar from './components/SearchBar';
import Loader from './components/Loader';

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currency, setCurrency] = useState('usd');
  const [sortConfig, setSortConfig] = useState({ key: 'market_cap', direction: 'desc' });

  const currencySymbol = {
    usd: '$',
    inr: '₹',
    eur: '€'
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCoins(currency);
      setCoins(data);
    } catch (error) {
      console.error(error);
      setError('Failed to fetch data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [currency]);

  const handleChange = e => {
    setSearch(e.target.value);
  };

  const handleCurrencyChange = e => {
    setCurrency(e.target.value);
  };

  const handleSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const sortedCoins = [...coins].sort((a, b) => {
    let aValue, bValue;
    if (sortConfig.key === 'price') {
      aValue = a.current_price;
      bValue = b.current_price;
    } else if (sortConfig.key === 'change') {
      aValue = a.price_change_percentage_24h;
      bValue = b.price_change_percentage_24h;
    } else {
      aValue = a.market_cap;
      bValue = b.market_cap;
    }

    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const filteredCoins = sortedCoins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="app">
            <div className="navbar">
              <div className="logo">
                <h1>DIGI<span className="accent">MIinT</span></h1>
              </div>
            </div>
            <div className="content-wrapper">
              <div className="search-container">
                <SearchBar onChange={handleChange} />
              </div>

              <div className="filters-container">
                <div className="currency-selector">
                  <select value={currency} onChange={handleCurrencyChange}>
                    <option value="usd">USD ($)</option>
                    <option value="inr">INR (₹)</option>
                    <option value="eur">EUR (€)</option>
                  </select>
                </div>
                <div className="sort-buttons">
                  <button
                    className={sortConfig.key === 'market_cap' ? 'active' : ''}
                    onClick={() => handleSort('market_cap')}
                  >
                    Market Cap {sortConfig.key === 'market_cap' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </button>
                  <button
                    className={sortConfig.key === 'price' ? 'active' : ''}
                    onClick={() => handleSort('price')}
                  >
                    Price {sortConfig.key === 'price' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </button>
                  <button
                    className={sortConfig.key === 'change' ? 'active' : ''}
                    onClick={() => handleSort('change')}
                  >
                    24h % {sortConfig.key === 'change' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </button>
                </div>
              </div>

              {error && (
                <div className="error-message" style={{ textAlign: 'center', color: '#ef4444', marginTop: '2rem' }}>
                  <p>{error}</p>
                  <button
                    onClick={fetchData}
                    style={{
                      marginTop: '1rem',
                      padding: '0.5rem 1rem',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    Retry
                  </button>
                </div>
              )}

              {loading && !error ? <Loader /> : (
                <>
                  {!error && (
                    filteredCoins.length > 0 ? (
                      <CoinList coins={filteredCoins} currencySymbol={currencySymbol[currency]} />
                    ) : (
                      <p className="no-results">No coins found matching "{search}"</p>
                    )
                  )}
                </>
              )}
            </div>
          </div>
        } />
        <Route path="/coin/:coinId" element={<CoinPage />} />
      </Routes>
    </Router>
  );
}

export default App;
