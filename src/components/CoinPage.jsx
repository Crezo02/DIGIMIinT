import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCoin, getCoinHistory } from '../services/api';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import Loader from './Loader';
import './CoinPage.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const CoinPage = () => {
    const { coinId } = useParams();
    const [coin, setCoin] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [days, setDays] = useState(1);
    const currency = 'usd'; // Simplified for now, can be context
    const currencySymbol = '$';

    useEffect(() => {
        const fetchData = async () => {
            try {
                const coinData = await getCoin(coinId);
                const historyData = await getCoinHistory(coinId, currency, days);
                setCoin(coinData);
                setHistory(historyData.prices);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [coinId, days]);

    if (loading || !coin) return <Loader />;

    const chartData = {
        labels: history.map(price => {
            let date = new Date(price[0]);
            let time = date.getHours() > 12
                ? `${date.getHours() - 12}:${date.getMinutes()} PM`
                : `${date.getHours()}:${date.getMinutes()} AM`;
            return days === 1 ? time : date.toLocaleDateString();
        }),
        datasets: [
            {
                label: `Price (Past ${days} Days) in ${currency.toUpperCase()}`,
                data: history.map(price => price[1]),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                pointRadius: 0,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    maxTicksLimit: 8,
                    color: '#94a3b8'
                }
            },
            y: {
                grid: {
                    color: 'rgba(148, 163, 184, 0.1)',
                    drawBorder: false,
                },
                ticks: {
                    color: '#94a3b8'
                }
            }
        }
    };

    return (
        <div className="coin-page">
            <div className="back-link">
                <Link to="/">← Back to Dashboard</Link>
            </div>
            <div className="coin-content">
                <div className="coin-header">
                    <div className="coin-title">
                        <img src={coin.image.large} alt={coin.name} />
                        <h1>{coin.name} ({coin.symbol.toUpperCase()})</h1>
                    </div>
                    <div className="coin-stats">
                        <div className="stat-row">
                            <span className="coin-rank">Rank #{coin.market_cap_rank}</span>
                        </div>
                        <div className="stat-row">
                            <h2>{currencySymbol}{coin.market_data.current_price[currency].toLocaleString()}</h2>
                            <span className={coin.market_data.price_change_percentage_24h < 0 ? 'red' : 'green'}>
                                {coin.market_data.price_change_percentage_24h.toFixed(2)}%
                            </span>
                        </div>
                    </div>
                </div>

                <div className="chart-container">
                    <div className="chart-controls">
                        {[1, 7, 30, 365].map((day) => (
                            <button
                                key={day}
                                className={days === day ? 'active' : ''}
                                onClick={() => setDays(day)}
                            >
                                {day === 1 ? '24h' : `${day}d`}
                            </button>
                        ))}
                    </div>
                    <Line data={chartData} options={chartOptions} />
                </div>

                <div className="coin-info">
                    <h3>Market Stats</h3>
                    <div className="info-grid">
                        <div className="info-item">
                            <span>Market Cap</span>
                            <p>{currencySymbol}{coin.market_data.market_cap[currency].toLocaleString()}</p>
                        </div>
                        <div className="info-item">
                            <span>24h High</span>
                            <p>{currencySymbol}{coin.market_data.high_24h[currency].toLocaleString()}</p>
                        </div>
                        <div className="info-item">
                            <span>24h Low</span>
                            <p>{currencySymbol}{coin.market_data.low_24h[currency].toLocaleString()}</p>
                        </div>
                        <div className="info-item">
                            <span>Circulating Supply</span>
                            <p>{coin.market_data.circulating_supply.toLocaleString()}</p>
                        </div>
                    </div>

                    <h3>About {coin.name}</h3>
                    <p className="coin-desc" dangerouslySetInnerHTML={{
                        __html: coin.description.en ? coin.description.en.split('. ')[0] + '.' : 'No description available.'
                    }}>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CoinPage;
