'use client';

import { useMemo, useState } from 'react';

const formatMoney = (value) => {
  if (value === null || Number.isNaN(value)) return '—';
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

const formatInteger = (value) => {
  if (value === null || Number.isNaN(value)) return '—';
  return value.toLocaleString();
};

export default function PositionSizePercent() {
  const [accountSize, setAccountSize] = useState('');
  const [riskPercent, setRiskPercent] = useState('1');
  const [stopLossPoints, setStopLossPoints] = useState('');
  const [pricePerPoint, setPricePerPoint] = useState('2');
  const [side, setSide] = useState('buy');

  const {
    riskAmount,
    perContractRisk,
    contracts,
    usedRisk
  } = useMemo(() => {
    const parsedAccount = Number.parseFloat(accountSize);
    const parsedRisk = Number.parseFloat(riskPercent);
    const parsedStop = Number.parseFloat(stopLossPoints);
    const parsedPrice = Number.parseFloat(pricePerPoint);

    const accountValid = Number.isFinite(parsedAccount) && parsedAccount > 0;
    const riskValid = Number.isFinite(parsedRisk) && parsedRisk > 0;
    const stopValid = Number.isFinite(parsedStop) && parsedStop > 0;
    const priceValid = Number.isFinite(parsedPrice) && parsedPrice > 0;

    const amount = accountValid && riskValid ? parsedAccount * (parsedRisk / 100) : null;
    const perContract = stopValid && priceValid ? parsedStop * parsedPrice : null;

    if (!amount || !perContract) {
      return {
        riskAmount: amount,
        perContractRisk: perContract,
        contracts: null,
        usedRisk: null
      };
    }

    const computedContracts = Math.floor(amount / perContract);
    const computedUsedRisk = computedContracts * perContract;

    return {
      riskAmount: amount,
      perContractRisk: perContract,
      contracts: computedContracts,
      usedRisk: computedUsedRisk
    };
  }, [accountSize, riskPercent, stopLossPoints, pricePerPoint]);

  const contractLabel = side === 'buy' ? 'buy' : 'sell';

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Position Sizing</p>
          <h1>Position Size (Risk %)</h1>
          <p className="lede">
            Size contracts based on a percentage of your account balance and a stop-loss in points.
          </p>
          <div className="formula">Risk $ = Account × Risk %</div>
        </div>
        <div className="badge">
          Risk target <strong>{formatMoney(riskAmount)}</strong>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Inputs</h2>
          <div className="field">
            <label htmlFor="account">Account size ($)</label>
            <input
              id="account"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 25000"
              value={accountSize}
              onChange={(event) => setAccountSize(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="riskPercent">Risk %</label>
            <input
              id="riskPercent"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 1"
              value={riskPercent}
              onChange={(event) => setRiskPercent(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="stopLoss">Stop-loss (points)</label>
            <input
              id="stopLoss"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 12"
              value={stopLossPoints}
              onChange={(event) => setStopLossPoints(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="price">Price per point ($)</label>
            <input
              id="price"
              type="number"
              min="0"
              step="0.01"
              value={pricePerPoint}
              onChange={(event) => setPricePerPoint(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="side">Side</label>
            <select
              id="side"
              value={side}
              onChange={(event) => setSide(event.target.value)}
            >
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </select>
          </div>
        </div>

        <div className="card">
          <h2>Results</h2>
          <div className="result">
            <span>Risk amount</span>
            <strong>{formatMoney(riskAmount)}</strong>
          </div>
          <div className="result">
            <span>Per-contract risk</span>
            <strong>{formatMoney(perContractRisk)}</strong>
          </div>
          <div className="result">
            <span>Contracts to {contractLabel}</span>
            <strong>{formatInteger(contracts)}</strong>
          </div>
          <div className="result">
            <span>Estimated risk used</span>
            <strong>{formatMoney(usedRisk)}</strong>
          </div>

          {contracts === 0 && perContractRisk && (
            <div className="callout warning">
              Risk target is smaller than one contract. Increase risk % or reduce stop-loss.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
