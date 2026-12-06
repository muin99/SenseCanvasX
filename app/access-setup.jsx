'use client';

import { useState } from 'react';

const options = [
  { id: 'audio', label: 'Spoken support and graph tables', changes: { audio: true, table: true } },
  { id: 'text', label: 'Text-first video study', changes: { text: true } },
  { id: 'large', label: 'Larger text and high contrast', changes: { large: true, contrast: true } },
  { id: 'simple', label: 'Plain-language explanations', changes: { simple: true } },
];

export default function AccessSetup({ speak, stop, apply, skip }) {
  const [selected, setSelected] = useState([]);
  const [feedback, setFeedback] = useState('');

  function suggest(id, message) {
    setSelected(current => current.includes(id) ? current : [...current, id]);
    setFeedback(message);
  }

  return <section className="panel stack" aria-label="Guided access setup">
    <p>Choose your formats directly or try the optional samples. Review and confirm any suggested settings before they are saved.</p>
    <details>
      <summary>Try visual and audio samples</summary>
      <div className="stack below">
        <h2>Visual sample</h2>
        <p>Try selecting the square with the blue swatch. Each option also has a text label.</p>
        <div className="actions">
          <button className="secondary" onClick={() => setFeedback('That was the red circle. You can try again or choose your format below.')}><span className="sample-swatch red" aria-hidden="true"/> Red circle</button>
          <button className="secondary" onClick={() => setFeedback('You selected the blue square. You can still choose any format below.')}><span className="sample-swatch blue" aria-hidden="true"/> Blue square</button>
          <button className="secondary" onClick={() => suggest('audio', 'Spoken support and graph tables selected for your review.')}>Offer spoken support</button>
        </div>
        <h2>Audio sample</h2>
        <p>Play a short word. You can type what you heard or choose text-first study.</p>
        <div className="actions">
          <button className="secondary" onClick={() => speak('River')}>Play sample word</button>
          <button className="secondary" onClick={stop}>Stop sample</button>
          <button className="secondary" onClick={() => suggest('text', 'Text-first video study selected for your review.')}>Offer text-first study</button>
        </div>
        <form className="actions" onSubmit={event => {
          event.preventDefault();
          const word = new FormData(event.currentTarget).get('word').trim().toLowerCase();
          setFeedback(word === 'river' ? 'You entered the sample word. Choose whichever formats work for you.' : 'You can replay the sample or choose a format below.');
        }}>
          <label className="field">Word you heard <input name="word" autoComplete="off"/></label>
          <button className="secondary">Check word</button>
        </form>
      </div>
    </details>
    <p role="status">{feedback}</p>
    <fieldset className="preference-list">
      <legend>Formats to apply</legend>
      {options.map(option => <label className="preference" key={option.id}>
        <input type="checkbox" checked={selected.includes(option.id)} onChange={event => {
          const checked = event.target.checked;
          setSelected(current => checked ? [...current, option.id] : current.filter(id => id !== option.id));
        }}/>
        <span>{option.label}</span>
      </label>)}
    </fieldset>
    <div className="actions">
      <button className="primary" onClick={() => apply(Object.assign({}, ...options.filter(option => selected.includes(option.id)).map(option => option.changes)))}>Apply and continue</button>
      <button className="secondary" onClick={skip}>Skip setup</button>
    </div>
  </section>;
}
