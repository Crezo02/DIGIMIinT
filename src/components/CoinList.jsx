import React from 'react';
import CoinItem from './CoinItem';

const CoinList = ({ coins, currencySymbol }) => {
    return (
        <div className="coin-container">
            <div className="heading">
                <p className="coin-name">Coin</p>
                <p>Price</p>
                <p>24h</p>
                <p className="hide-mobile">Mkt Cap</p>
            </div>
            {coins.map((coin) => (
                <CoinItem key={coin.id} coin={coin} currencySymbol={currencySymbol} />
            ))}
        </div>
    );
};

export default CoinList;
