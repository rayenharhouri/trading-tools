'use client';

import { useMemo, useState } from 'react';

const formatMoney = (value) => {
  if (value === null || Number.isNaN(value)) return '—';
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

export default function PipValueCalculator() {
  const [contracts, setContracts] = useState('');
  const [pricePerPoint, setPricePerPoint] = useState('2');
  const [pointLabel, setPointLabel] = useState('point');

  const {
    valuePerPoint,
    valuePerTen,
    valuePerHundred
  } = useMemo(() => {
    const parsedContracts = Number.parseInt(contracts, 10);
    const parsedPrice = Number.parseFloat(pricePerPoint);

    const contractsValid = Number.isFinite(parsedContracts) && parsedContracts >= 0;
    const priceValid = Number.isFinite(parsedPrice) && parsedPrice > 0;

    if (!contractsValid || !priceValid) {
      return {
        valuePerPoint: null,
        valuePerTen: null,
        valuePerHundred: null
      };
    }

    const perPoint = parsedContracts * parsedPrice;

    return {
      valuePerPoint: perPoint,
      valuePerTen: perPoint * 10,
      valuePerHundred: perPoint * 100
    };
  }, [contracts, pricePerPoint]);

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Point Value</p>
          <h1>Pip / Point Value</h1>
          <p className="lede">
            Translate contract size into the dollar value of each point (or pip).
          </p>
          <div className="formula">Value per point = Contracts × Price per Point</div>
        </div>
        <div className="badge">
          {formatMoney(valuePerPoint)} per {pointLabel}
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Inputs</h2>
          <div className="field">
            <label htmlFor="contracts">Contracts</label>
            <input
              id="contracts"
              type="number"
              min="0"
              step="1"
              placeholder="e.g. 4"
              value={contracts}
              onChange={(event) => setContracts(event.target.value)}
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
            <label htmlFor="label">Label (pip / point)</label>
            <input
              id="label"
              type="text"
              placeholder="point"
              value={pointLabel}
              onChange={(event) => setPointLabel(event.target.value || 'point')}
            />
            <p className="hint">Use "pip" if you trade FX, or keep "point".</p>
          </div>
        </div>

        <div className="card">
          <h2>Results</h2>
          <div className="result">
            <span>Value per {pointLabel}</span>
            <strong>{formatMoney(valuePerPoint)}</strong>
          </div>
          <div className="result">
            <span>Value per 10 {pointLabel}s</span>
            <strong>{formatMoney(valuePerTen)}</strong>
          </div>
          <div className="result">
            <span>Value per 100 {pointLabel}s</span>
            <strong>{formatMoney(valuePerHundred)}</strong>
          </div>

          {contracts === '0' && (
            <div className="callout warning">
              Contract size is zero. Enter a positive number to see values.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
