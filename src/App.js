import { useState } from 'react';
import './App.css';
import { DAYS, getNextDay } from './dayCycle.mjs';

function App() {
  const [currentDay, setCurrentDay] = useState(DAYS[0]);

  return (
    <main className="app-shell">
      <section className="day-panel" aria-labelledby="day-cycler-title">
        <p className="eyebrow">C-51</p>
        <h1 id="day-cycler-title">Day Cycler</h1>
        <p className="lede">Step through the week one day at a time.</p>

        <div className="day-display" aria-live="polite">
          <span className="day-label">Current day</span>
          <strong>{currentDay}</strong>
        </div>

        <button
          className="next-button"
          type="button"
          onClick={() => setCurrentDay((day) => getNextDay(day))}
        >
          Next day
        </button>
      </section>
    </main>
  );
}

export default App;
