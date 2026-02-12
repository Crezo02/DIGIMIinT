import React from 'react';
import { Link } from 'react-router-dom';

const CoinItem = ({ coin, currencySymbol }) => {
    return (
        <Link to={`/coin/${coin.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
            <div className="coin-row">
                <div className="img-symbol">
                    <img src={coin.image} alt={coin.name} />
                    <p>{coin.symbol.toUpperCase()}</p>
                </div>
                <p className="coin-name">{coin.name}</p>
                <p className="coin-price">{currencySymbol}{coin.current_price.toLocaleString()}</p>
                <p className={coin.price_change_percentage_24h < 0 ? 'red' : 'green'}>
                    {coin.price_change_percentage_24h?.toFixed(2)}%
                </p>
                <p className="hide-mobile">{currencySymbol}{coin.market_cap.toLocaleString()}</p>
            </div>
        </Link>
    );
};

export default CoinItem;
