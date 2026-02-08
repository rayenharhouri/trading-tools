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

export default function Home() {
  const [points, setPoints] = useState('');
  const [pricePerPoint, setPricePerPoint] = useState('2');
  const [contracts, setContracts] = useState('');
  const [targetRisk, setTargetRisk] = useState('');
  const [side, setSide] = useState('buy');

  const {
    perContractRisk,
    computedContracts,
    computedRisk,
    maxContractsForTarget
  } = useMemo(() => {
    const parsedPoints = Number.parseFloat(points);
    const parsedPrice = Number.parseFloat(pricePerPoint);
    const parsedContracts = Number.parseInt(contracts, 10);
    const parsedTargetRisk = Number.parseFloat(targetRisk);

    const pointsValid = Number.isFinite(parsedPoints) && parsedPoints > 0;
    const priceValid = Number.isFinite(parsedPrice) && parsedPrice > 0;
    const perContract = pointsValid && priceValid ? parsedPoints * parsedPrice : null;

    const hasContracts = contracts.trim() !== '' && Number.isFinite(parsedContracts) && parsedContracts >= 0;
    const hasTargetRisk = targetRisk.trim() !== '' && Number.isFinite(parsedTargetRisk) && parsedTargetRisk >= 0;

    let effectiveContracts = null;
    let riskTotal = null;
    let maxFromTarget = null;

    if (perContract && perContract > 0) {
      if (hasContracts) {
        effectiveContracts = parsedContracts;
        riskTotal = effectiveContracts * perContract;

        if (hasTargetRisk) {
          maxFromTarget = Math.floor(parsedTargetRisk / perContract);
        }
      } else if (hasTargetRisk) {
        effectiveContracts = Math.floor(parsedTargetRisk / perContract);
        riskTotal = effectiveContracts * perContract;
      }
    }

    return {
      perContractRisk: perContract,
      computedContracts: effectiveContracts,
      computedRisk: riskTotal,
      maxContractsForTarget: maxFromTarget
    };
  }, [points, pricePerPoint, contracts, targetRisk]);

  const contractLabel = side === 'buy' ? 'buy' : 'sell';

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Trading Utility</p>
          <h1>Contract Risk Calculator</h1>
          <p className="lede">
            Enter points and price per point to estimate contract size and total risk.
            Use target risk to compute max contracts, or enter contracts to see the risk.
          </p>
          <div className="formula">Risk = Contracts × Price per Point × Points</div>
        </div>
        <div className="badge">
          1 point = <strong>$2</strong>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Inputs</h2>
          <div className="field">
            <label htmlFor="points">Points</label>
            <input
              id="points"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 12.5"
              value={points}
              onChange={(event) => setPoints(event.target.value)}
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
            <label htmlFor="contracts">Contracts (optional)</label>
            <input
              id="contracts"
              type="number"
              min="0"
              step="1"
              placeholder="e.g. 3"
              value={contracts}
              onChange={(event) => setContracts(event.target.value)}
            />
            <p className="hint">If you fill this, we compute total risk.</p>
          </div>
          <div className="field">
            <label htmlFor="risk">Target risk $ (optional)</label>
            <input
              id="risk"
              type="number"
              min="0"
              step="1"
              placeholder="e.g. 250"
              value={targetRisk}
              onChange={(event) => setTargetRisk(event.target.value)}
            />
            <p className="hint">Leave contracts empty to compute max contracts.</p>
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
            <strong>{formatInteger(computedContracts)}</strong>
          </div>
          <div className="result">
            <span>Total risk</span>
            <strong>{formatMoney(computedRisk)}</strong>
          </div>

          {maxContractsForTarget !== null && (
            <div className="callout">
              Max contracts at target risk: <strong>{formatInteger(maxContractsForTarget)}</strong>
            </div>
          )}

          {perContractRisk && targetRisk.trim() !== '' && computedContracts === 0 && (
            <div className="callout warning">
              Target risk is lower than one contract. Increase target risk or reduce points.
            </div>
          )}
        </div>
      </section>

      <section className="notes">
        <h3>Quick Notes</h3>
        <ul>
          <li>Contracts are rounded down when using target risk.</li>
          <li>Update price per point if your instrument uses a different value.</li>
          <li>This is a sizing tool, not financial advice.</li>
        </ul>
      </section>
    </main>
  );
}
