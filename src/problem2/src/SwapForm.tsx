import { useState, useMemo } from 'react';
import type { Currency } from './types/token';
import { TOKENS } from './constants/tokens';
import { RATES } from './constants/rates';
import './SwapForm.css';

const SwapForm = () => {
    const [amount, setAmount] = useState('');
    const [fromCurrency, setFromCurrency] = useState<Currency>('BTC');
    const [toCurrency, setToCurrency] = useState<Currency>('ETH');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const fromToken = TOKENS.find(t => t.symbol === fromCurrency);
    const toToken = TOKENS.find(t => t.symbol === toCurrency);

    const receiveAmount = useMemo(() => {
        const numericAmount = Number(amount);

        if (!numericAmount || fromCurrency === toCurrency) {
            return '';
        }

        const usdValue = numericAmount * RATES[fromCurrency];
        return (usdValue / RATES[toCurrency]).toFixed(4);
    }, [amount, fromCurrency, toCurrency]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const numericAmount = Number(amount);

        if (numericAmount <= 0) {
            setError('Amount must be greater than 0');
            return;
        }

        if (fromCurrency === toCurrency) {
            setError('Please select different currencies');
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            alert('Swap successful!');
        }, 1000);
    };

    return (
        <div className="page">
            <form className="swap-card" onSubmit={handleSubmit}>
                <div className="card-header">
                    <h2>Swap</h2>
                </div>

                <div className="section">
                    <label>Amount to send</label>
                    <div className="input-row">
                        <input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />

                        <select
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value as Currency)}
                        >
                            {TOKENS.map(token => (
                                <option key={token.symbol} value={token.symbol}>
                                    {token.symbol}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="token-row">
                        {fromToken?.icon ? (
                            <img src={fromToken.icon} alt={fromToken.symbol} />
                        ) : (
                            <span className="token-fallback">{fromToken?.label}</span>
                        )}
                    </div>
                </div>

                <div className="swap-icon">⇅</div>

                <div className="section">
                    <label>Amount to receive</label>
                    <div className="input-row">
                        <input
                            type="text"
                            value={receiveAmount}
                            disabled
                            placeholder="0.00"
                        />

                        <select
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value as Currency)}
                        >
                            {TOKENS.map(token => (
                                <option key={token.symbol} value={token.symbol}>
                                    {token.symbol}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="token-row">
                        {toToken?.icon ? (
                            <img src={toToken.icon} alt={toToken.symbol} />
                        ) : (
                            <span className="token-fallback">{toToken?.label}</span>
                        )}
                    </div>
                </div>

                {error && <p className="error">{error}</p>}

                <button className="primary-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Swapping…' : 'Confirm Swap'}
                </button>
            </form>
        </div>
    );
};

export default SwapForm;
