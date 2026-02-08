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

export default function FixedRiskPositionSize() {
  const [riskAmount, setRiskAmount] = useState('');
  const [stopLossPoints, setStopLossPoints] = useState('');
  const [pricePerPoint, setPricePerPoint] = useState('2');
  const [side, setSide] = useState('buy');

  const {
    perContractRisk,
    contracts,
    usedRisk,
    remainingRisk
  } = useMemo(() => {
    const parsedRisk = Number.parseFloat(riskAmount);
    const parsedStop = Number.parseFloat(stopLossPoints);
    const parsedPrice = Number.parseFloat(pricePerPoint);

    const riskValid = Number.isFinite(parsedRisk) && parsedRisk > 0;
    const stopValid = Number.isFinite(parsedStop) && parsedStop > 0;
    const priceValid = Number.isFinite(parsedPrice) && parsedPrice > 0;

    const perContract = stopValid && priceValid ? parsedStop * parsedPrice : null;

    if (!riskValid || !perContract) {
      return {
        perContractRisk: perContract,
        contracts: null,
        usedRisk: null,
        remainingRisk: null
      };
    }

    const computedContracts = Math.floor(parsedRisk / perContract);
    const computedUsedRisk = computedContracts * perContract;
    const computedRemaining = parsedRisk - computedUsedRisk;

    return {
      perContractRisk: perContract,
      contracts: computedContracts,
      usedRisk: computedUsedRisk,
      remainingRisk: computedRemaining
    };
  }, [riskAmount, stopLossPoints, pricePerPoint]);

  const contractLabel = side === 'buy' ? 'buy' : 'sell';

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Position Sizing</p>
          <h1>Position Size (Fixed $ Risk)</h1>
          <p className="lede">
            Use a fixed dollar risk to determine contract size based on your stop-loss.
          </p>
          <div className="formula">Contracts = Risk $ ÷ (Stop-loss × Price per Point)</div>
        </div>
        <div className="badge">
          Risk budget <strong>{formatMoney(Number.parseFloat(riskAmount))}</strong>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Inputs</h2>
          <div className="field">
            <label htmlFor="riskAmount">Risk amount ($)</label>
            <input
              id="riskAmount"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 250"
              value={riskAmount}
              onChange={(event) => setRiskAmount(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="stopLoss">Stop-loss (points)</label>
            <input
              id="stopLoss"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 10"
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
          <div className="result">
            <span>Remaining risk</span>
            <strong>{formatMoney(remainingRisk)}</strong>
          </div>

          {contracts === 0 && perContractRisk && (
            <div className="callout warning">
              Risk budget is smaller than one contract. Increase risk or reduce stop-loss.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
