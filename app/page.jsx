'use client';

import { useEffect, useRef, useState } from 'react';
import { Accessibility, ArrowRight, AudioLines, Bookmark, BookOpen, ChartNoAxesCombined, Check, CircleHelp, Compass, ExternalLink, Fingerprint, LayoutGrid, Play, Search, Settings2, Sparkles, Video, Volume2 } from 'lucide-react';
import { answers, points, preferences, resources, studyNotes } from './demo';
import AccessSetup from './access-setup';

const sections = [
  ['home', 'Overview', LayoutGrid], ['explore', 'Explore', Compass],
  ['graph', 'Graph lab', ChartNoAxesCombined], ['video', 'Video studio', Video],
  ['research', 'Research desk', BookOpen], ['assistant', 'Study assistant', Sparkles],
  ['saved', 'Saved items', Bookmark], ['settings', 'Accessibility', Settings2],
];

const titleById = Object.fromEntries(sections.map(([id, label]) => [id, label]));
const tools = [
  ['graph', 'Graph lab', 'Explore curves with sound, visuals, and an accessible data table.', ChartNoAxesCombined, 'mint'],
  ['video', 'Video studio', 'Study a video alongside a text-first lesson and read-aloud notes.', Video, 'violet'],
  ['research', 'Research desk', 'Read source-linked explanations and save papers for later.', BookOpen, 'peach'],
];

function Curve({ index = 4, decorative = false }) {
  return <svg className={decorative ? 'hero-curve' : 'plot'} viewBox="0 0 420 250" role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : 'Upward-opening parabola, with its minimum at the origin.'}>
    <defs><pattern id={decorative ? 'hero-grid' : 'plot-grid'} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".19"/></pattern></defs>
    <rect x="2" y="2" width="416" height="246" rx="14" fill={decorative ? 'none' : '#eaf9f4'}/>
    <rect x="3" y="3" width="414" height="244" rx="14" fill={decorative ? 'url(#hero-grid)' : 'url(#plot-grid)'}/>
    <path d="M18 211H402M210 18V230" fill="none" stroke="currentColor" strokeOpacity=".5"/>
    <path d="M42 35 Q210 387 378 35" fill="none" stroke="currentColor" strokeWidth="3.7" strokeLinecap="round"/>
    {[-4, -2, 0, 2, 4].map(x => <circle key={x} cx={210 + x * 42} cy={211 - x * x * 11} r="3.5" fill="currentColor"/>)}
    <circle cx={210 + points[index].x * 42} cy={211 - points[index].y * 11} r="11" fill="currentColor" opacity=".25"/>
    <circle cx={210 + points[index].x * 42} cy={211 - points[index].y * 11} r="5.5" fill="currentColor"/>
    {!decorative && <g fill="currentColor" fontSize="12"><text x="391" y="203">x</text><text x="218" y="22">y</text></g>}
  </svg>;
}

const profileDefaults = { large: false, contrast: false, simple: false, table: false, text: false, audio: false };
const accessPaths = [
  { label: 'Use the keyboard or a screen reader', audience: 'For blind and low-vision learners', detail: 'Explore exact graph coordinates or play an audio trace.', view: 'graph', preferences: { table: true } },
  { label: 'Read the lesson', audience: 'For Deaf and hard-of-hearing learners', detail: 'Open text study notes alongside the video source.', view: 'video', preferences: { text: true } },
  { label: 'Search by typing', audience: 'For nonspeaking learners and anyone who prefers typing', detail: 'Find resources using a keyboard or your usual input device.', view: 'explore' },
  { label: 'Read a plain-language explanation', audience: 'For learners with cognitive or learning disabilities', detail: 'Start with a simpler research note and open the source when ready.', view: 'research', preferences: { simple: true } },
];

export default function Workspace() {
  const [view, setView] = useState('home');
  const [profile, setProfile] = useState(profileDefaults);
  const [name, setName] = useState('');
  const [saved, setSaved] = useState([]);
  const [ready, setReady] = useState(false);
  const [guided, setGuided] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [notice, setNotice] = useState('');
  const heading = useRef(null);
  const searchInput = useRef(null);
  const navigated = useRef(false);

  useEffect(() => {
    try {
      const previous = JSON.parse(localStorage.getItem('sensecanvas-demo') || '{}');
      setProfile({ ...profileDefaults, ...previous.profile });
      setName(typeof previous.name === 'string' ? previous.name : '');
      setSaved(Array.isArray(previous.saved) ? previous.saved : []);
      setGuided(previous.guided === true);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem('sensecanvas-demo', JSON.stringify({ profile, name, saved, guided })); } catch {}
  }, [ready, profile, name, saved, guided]);

  useEffect(() => {
    if (navigated.current) heading.current?.focus();
  }, [view]);

  function go(id) {
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
    setNotice('');
    navigated.current = true;
    if (id === view) heading.current?.focus();
    setView(id);
  }

  function search(event) {
    event.preventDefault();
    setFilter(query.trim());
    go('explore');
  }

  function save(id) {
    const exists = saved.includes(id);
    setSaved(exists ? saved.filter(item => item !== id) : [...saved, id]);
    setNotice(exists ? 'Removed from saved items.' : 'Added to saved items.');
  }

  function speak(content) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      setNotice('Read aloud is unavailable in this browser. The full text is on this page.');
      return;
    }
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(content);
    speech.lang = 'en';
    speech.onerror = event => {
      if (!['canceled', 'interrupted'].includes(event.error)) setNotice('Read aloud could not start. The full text is on this page.');
    };
    window.speechSynthesis.speak(speech);
  }

  function readControls(content) {
    return <div className="actions"><button className="secondary" onClick={() => speak(content)}><Volume2 size={18}/> Read aloud</button><button className="text-button" onClick={() => window.speechSynthesis?.cancel()}>Stop reading</button></div>;
  }

  function openProfile() {
    go(name ? 'settings' : 'login');
  }

  function renderResources(items) {
    return <div className="stack">{items.map(item => <article className="panel result" key={item.id}>
      <div><p className="eyebrow">{item.type}</p><h2>{item.title}</h2><p>{item.detail}</p></div>
      <div className="actions"><button className="secondary" onClick={() => go(item.id)}>Open <ArrowRight size={16}/></button>
        <button className="icon-button" aria-label={'Save ' + item.title} aria-pressed={saved.includes(item.id)} onClick={() => save(item.id)}><Bookmark size={19} fill={saved.includes(item.id) ? 'currentColor' : 'none'}/></button></div>
    </article>)}</div>;
  }

  const activeTitle = titleById[view] || { login: 'Sign in', register: 'Create a demo profile', setup: 'Make it yours', guided: 'Choose how you want to learn', help: 'Help and shortcuts' }[view];
  const results = resources.filter(item => {
    const text = [item.title, item.detail, item.tags].join(' ').toLowerCase();
    return filter.toLowerCase().split(/\s+/).every(word => text.includes(word));
  });

  return <div className={['shell', profile.large && 'large', profile.contrast && 'contrast'].filter(Boolean).join(' ')}>
    <a className="skip" href="#main">Skip to content</a>
    <aside className="sidebar">
      <button className="brand" onClick={() => go('home')}><span className="brand-mark"><AudioLines size={23}/></span><span>SenseCanvas <b>X</b><small>Education without barriers</small></span></button>
      <nav aria-label="Workspace">
        <p className="nav-label">Workspace</p>
        {sections.map(([id, label, Icon], index) => <button key={id} className={'nav-link ' + (index === 6 ? 'nav-divider' : '')} aria-current={view === id ? 'page' : undefined} onClick={() => go(id)}><Icon size={19}/>{label}</button>)}
      </nav>
      <div className="sidebar-footer"><button className="nav-link" onClick={() => go('help')}><CircleHelp size={19}/> Help and shortcuts</button><span>Round 1 prototype</span></div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <form className="search" role="search" onSubmit={search}><Search size={20}/><input ref={searchInput} aria-label="Search learning resources" placeholder="Search lessons, graphs, and papers" value={query} onChange={event => setQuery(event.target.value)}/><button className="icon-button search-submit" aria-label="Search"><ArrowRight size={18}/></button></form>
        <div className="actions"><button className="secondary access-button" onClick={() => go('settings')}><Accessibility size={19}/> <span>Access settings</span></button><button className="avatar" aria-label={name ? 'Open profile settings for ' + name : 'Sign in'} onClick={openProfile}>{name ? name.slice(0, 1).toUpperCase() : <Fingerprint size={21}/>}</button></div>
      </header>
      <main id="main" tabIndex={-1}>
        {view === 'home' ? <>
          <div className="intro"><p className="eyebrow"><span className="status-dot"/> Built for learners with disabilities</p><h1 tabIndex={-1} ref={heading}>{name ? 'Welcome, ' + name : 'Learn in your own way.'}</h1><p>Find, study, and verify educational resources independently. Start as a guest and choose the formats you use.</p></div>
          {ready && !guided && <section className="panel stack" aria-labelledby="first-visit-title">
            <h2 id="first-visit-title">Set up your access</h2>
            <p>Choose spoken support, larger text, video study notes, or plain language. You can start studying right away.</p>
            <div className="actions"><button className="primary" onClick={() => go('guided')}>Start guided setup</button><button className="secondary" onClick={() => { setGuided(true); heading.current?.focus(); }}>Skip guided setup</button></div>
          </section>}
          <section className="tool-section access-paths" aria-labelledby="access-paths-title">
            <div className="section-title"><h2 id="access-paths-title">Choose a way to start</h2><button className="text-button" onClick={() => go('settings')}>Adjust access settings <ArrowRight size={16}/></button></div>
            <div className="access-grid">{accessPaths.map(path => <button key={path.label} className="tool-card" onClick={() => {
              if (path.preferences) setProfile(current => ({ ...current, ...path.preferences }));
              if (path.view === 'explore') setFilter('');
              go(path.view);
              if (path.view === 'explore') requestAnimationFrame(() => searchInput.current?.focus());
            }}><span className="tool-title">{path.label}</span><span className="access-audience">{path.audience}</span><span className="tool-copy">{path.detail}</span></button>)}</div>
          </section>
          <section className="hero" aria-labelledby="feature-title">
            <div className="hero-content"><p className="hero-label"><Sparkles size={15}/> Featured in Graph Lab</p><h2 id="feature-title">Hear the shape<br/>of a parabola.</h2><p>Follow the curve visually, listen to its pitch change, or move through the coordinates one by one.</p><button className="primary hero-button" onClick={() => go('graph')}><Play size={17} fill="currentColor"/> Open graph lab <ArrowRight size={17}/></button></div>
            <div className="hero-art" aria-hidden="true"><div className="art-label"><span/> y = x²</div><Curve decorative/><div className="art-footer"><AudioLines size={20}/> Audio trace <span>·</span> Quadratic functions</div></div>
          </section>
          <section className="tool-section" aria-labelledby="tools-title">
            <div className="section-title"><h2 id="tools-title">Explore your tools</h2><button className="text-button" onClick={() => { setFilter(''); go('explore'); }}>Browse resources <ArrowRight size={16}/></button></div>
            <div className="tools-grid">{tools.map(([id, label, description, Icon, color]) => <button key={id} className="tool-card" onClick={() => go(id)}><span className={'tool-icon ' + color}><Icon size={24}/></span><ArrowRight className="card-arrow" size={19}/><span className="tool-title">{label}</span><span className="tool-copy">{description}</span></button>)}</div>
          </section>
          <section className="setup-strip"><div className="tool-icon violet"><Accessibility size={24}/></div><div><h2>Your workspace, your preferences</h2><p>Choose text size, contrast, plain language, and default formats.</p></div><button className="secondary" onClick={() => go('setup')}>Personalize <ArrowRight size={16}/></button></section>
        </> : <>
          <button className="text-button back" onClick={() => go('home')}>← Overview</button>
          <h1 tabIndex={-1} ref={heading}>{activeTitle}</h1>
          {view === 'explore' && <><p className="lede">Search the curated demo library or continue your search on the web.</p><div className="section-title"><h2>{filter ? 'Results for “' + filter + '”' : 'Learning resources'}</h2>{filter && <a className="secondary" href={'https://www.google.com/search?q=' + encodeURIComponent(filter)} target="_blank" rel="noreferrer">Search web (new tab) <ExternalLink size={16}/></a>}</div>{results.length ? renderResources(results) : <p>No demo items matched. Try calculus, graph, or chart.</p>}</>}
          {profile.audio && view !== 'guided' && readControls(view === 'explore' ? 'Explore. Use the search field to enter a topic. Results list the available learning resources.' : activeTitle)}
          {view === 'guided' && <AccessSetup speak={speak} stop={() => window.speechSynthesis?.cancel()} apply={changes => {
            setProfile(current => ({ ...current, ...changes }));
            setGuided(true);
            go('home');
          }} skip={() => { setGuided(true); go('home'); }}/>}
          {view === 'graph' && <Graph key={String(profile.table)} tableFirst={profile.table} save={() => save('graph')} saved={saved.includes('graph')} notice={setNotice} speak={profile.audio ? speak : undefined}/>}
          {view === 'video' && <VideoLesson key={String(profile.text)} textFirst={profile.text} simple={profile.simple} readControls={readControls} save={() => save('video')} saved={saved.includes('video')}/>}
          {view === 'research' && <Research simple={profile.simple} readControls={readControls} save={() => save('research')} saved={saved.includes('research')}/>}
          {view === 'assistant' && <Assistant go={go} readControls={readControls}/>}
          {view === 'saved' && <><p className="lede">Resources bookmarked on this device.</p>{saved.length ? renderResources(resources.filter(item => saved.includes(item.id))) : <div className="panel"><p>Your saved items will appear here.</p><button className="primary" onClick={() => { setFilter(''); go('explore'); }}>Browse resources <ArrowRight size={16}/></button></div>}</>}
          {(view === 'settings' || view === 'setup') && <><p className="lede">Choose what works for you. You can combine preferences and change them anytime.</p><fieldset className="panel preference-list"><legend>Learning preferences</legend>{preferences.map(([id, label, description]) => <label className="preference" key={id}><input type="checkbox" checked={profile[id]} onChange={event => setProfile({ ...profile, [id]: event.target.checked })}/><span><strong>{label}</strong><small>{description}</small></span></label>)}</fieldset><div className="actions below"><button className="primary" onClick={() => go('home')}><Check size={18}/> {view === 'setup' ? 'Continue to workspace' : 'Done'}</button><button className="secondary" onClick={() => go('guided')}>Start guided setup</button><button className="secondary" onClick={() => { setProfile(profileDefaults); setNotice('Preferences reset.'); }}>Reset preferences</button>{name && <button className="text-button" onClick={() => { setName(''); go('home'); }}>Sign out</button>}</div></>}
          {(view === 'login' || view === 'register') && <Profile mode={view} go={go} finish={value => { setName(value); go(view === 'register' ? 'setup' : 'home'); }}/>}
          {view === 'help' && <div className="panel stack"><h2>Navigate the workspace</h2><p>Use Tab or Shift+Tab to move between controls. Use Enter or Space to activate buttons. Use arrow keys on the graph slider.</p><p>Use Access settings to change the display and default formats. Graph audio and read aloud start only when requested.</p><button className="secondary" onClick={() => go('settings')}>Open access settings</button></div>}
        </>}
        <p className="notice" role="status">{notice}</p>
      </main>
      <footer className="workspace-footer"><span>SenseCanvas X</span><a href="https://sdgs.un.org/goals/goal4">SDG Target 4.5 · Quality Education</a></footer>
    </div>
  </div>;
}

function Profile({ mode, go, finish }) {
  const register = mode === 'register';
  const [displayName, setDisplayName] = useState('');
  return <div className="panel narrow"><p>Preview the {register ? 'registration' : 'sign-in'} flow with a display name. No password or email is needed for this demo.</p>
    <form className="stack" onSubmit={event => { event.preventDefault(); finish(displayName.trim()); }}>
      <label className="field">Display name <input required pattern=".*\S.*" maxLength={30} autoComplete="nickname" value={displayName} onChange={event => setDisplayName(event.target.value)}/></label>
      <button className="primary">{register ? 'Create demo profile' : 'Enter demo workspace'} <ArrowRight size={16}/></button>
    </form>
    <div className="actions below"><button className="text-button" onClick={() => go(register ? 'login' : 'register')}>{register ? 'Back to sign in' : 'Create a demo profile'}</button><button className="text-button" onClick={() => go('home')}>Continue as guest</button></div>
  </div>;
}

function Graph({ tableFirst, save, saved, notice, speak }) {
  const [mode, setMode] = useState(tableFirst ? 'table' : 'curve');
  const [index, setIndex] = useState(4);
  const [playing, setPlaying] = useState(false);
  const activeAudio = useRef(null);
  const point = points[index];

  useEffect(() => () => {
    if (activeAudio.current) {
      activeAudio.current.context.close().catch(() => {});
      activeAudio.current = null;
    }
  }, []);

  async function play() {
    if (activeAudio.current) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) { notice('Audio trace is unavailable. Use the coordinates or curve.'); return; }
    try {
      const context = new Audio();
      const token = { context };
      activeAudio.current = token;
      await context.resume();
      if (activeAudio.current !== token) return;
      setPlaying(true);
      const start = context.currentTime + .04;
      points.forEach(({ y }, i) => {
        const tone = context.createOscillator();
        const gain = context.createGain();
        const time = start + i * .22;
        tone.frequency.value = 220 + y * 30;
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(.08, time + .035);
        gain.gain.linearRampToValueAtTime(0, time + .19);
        tone.connect(gain).connect(context.destination);
        if (i === points.length - 1) tone.onended = () => {
          if (activeAudio.current === token) stop();
        };
        tone.start(time);
        tone.stop(time + .20);
      });
    } catch {
      stop();
      notice('Audio could not start. Use the coordinates or curve.');
    }
  }

  function stop() {
    const token = activeAudio.current;
    activeAudio.current = null;
    token?.context.close().catch(() => {});
    setPlaying(false);
  }

  return <><p className="lede">Explore y = x² with a curve, coordinate table, and an optional audio trace.</p>
    <div className="detail-grid"><section className="panel"><div className="section-title"><h2>Quadratic function</h2><SaveButton saved={saved} save={save}/></div>
      <div className="segmented" aria-label="Graph format" role="group"><button aria-pressed={mode === 'curve'} onClick={() => setMode('curve')}>Curve</button><button aria-pressed={mode === 'table'} onClick={() => setMode('table')}>Data table</button></div>
      {mode === 'curve' ? <Curve index={index}/> : <table><caption>Coordinates for y = x²</caption><thead><tr><th scope="col">x</th><th scope="col">y</th></tr></thead><tbody>{points.map(({ x, y }) => <tr key={x} className={point.x === x ? 'current-row' : ''}><th scope="row">{x}</th><td>{y}</td></tr>)}</tbody></table>}
      <label className="field slider">Trace a point<input type="range" min="0" max="8" value={index} aria-valuetext={'x ' + point.x + ', y ' + point.y} onChange={event => setIndex(Number(event.target.value))}/></label>
      <output>x = {point.x}, y = {point.y}</output>
      {speak && <div className="actions below"><button className="secondary" onClick={() => speak('x equals ' + point.x + ', y equals ' + point.y)}>Read current coordinates</button><button className="secondary" onClick={() => speak('The curve falls toward its minimum at zero, zero, then rises.')}>Read graph summary</button></div>}
    </section><aside className="panel insight"><div className="tool-icon mint"><AudioLines size={24}/></div><h2>Listen to the curve</h2><p>The trace moves from x = −4 to x = 4. Higher y-values make higher notes.</p><button className="primary" onClick={playing ? stop : play}><Volume2 size={18}/> {playing ? 'Stop audio trace' : 'Play audio trace'}</button><h3>Points to look for</h3><p>The lowest point is (0, 0). The left and right sides mirror each other.</p></aside></div>
  </>;
}

function SaveButton({ saved, save }) {
  return <button className="secondary" aria-pressed={saved} onClick={save}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/> Save resource</button>;
}

function VideoLesson({ textFirst, simple, readControls, save, saved }) {
  const [mode, setMode] = useState(textFirst ? 'notes' : 'video');
  return <><p className="lede">Explore calculus through an external video or original text-first study notes.</p><div className="panel stack"><div className="section-title"><h2>The essence of calculus</h2><SaveButton save={save} saved={saved}/></div>
    <div className="segmented" role="group" aria-label="Video study format"><button aria-pressed={mode === 'video'} onClick={() => setMode('video')}>Video source</button><button aria-pressed={mode === 'notes'} onClick={() => setMode('notes')}>Study notes</button></div>
    {mode === 'video' ? <div className="video-stage"><Video size={48}/><h3>3Blue1Brown</h3><p>Playback and available captions are provided by YouTube.</p><a className="primary" href="https://www.youtube.com/watch?v=WUvTyaaNkzM" target="_blank" rel="noreferrer">Watch on YouTube (new tab) <ExternalLink size={16}/></a></div> : <><p>Original sample notes on rates of change.</p><ol className="notes">{studyNotes.map(([id, title, detail]) => <li key={id}><h3>{title}</h3><p>{detail}</p></li>)}</ol>{simple && <p>In short, a derivative tells you how fast something changes at one moment.</p>}{readControls(studyNotes.map(([, title, detail]) => title + '. ' + detail).join(' '))}</>}
  </div></>;
}

function Research({ simple, readControls, save, saved }) {
  const [plain, setPlain] = useState(simple);
  const explanation = plain ? 'The researchers tested whether computers could read graphs and answer questions about the numbers. Some questions ask the computer to compare values or do simple math.' : 'ChartQA is a benchmark for visual and logical reasoning over charts. It includes human-written questions and generated questions, some of which require arithmetic over chart values.';
  return <><p className="lede">Read a study note, change its reading level, and open the original paper.</p><article className="panel stack"><div className="section-title"><h2>ChartQA</h2><SaveButton saved={saved} save={save}/></div>
    <p className="eyebrow">Masry et al. · 2022 · Research paper</p>
    <div className="segmented" role="group" aria-label="Reading level"><button aria-pressed={!plain} onClick={() => setPlain(false)}>Standard</button><button aria-pressed={plain} onClick={() => setPlain(true)}>Plain language</button></div>
    <p>{explanation}</p>{readControls(explanation)}
    <a className="text-button" href="https://arxiv.org/abs/2203.10244" target="_blank" rel="noreferrer">Read the original paper (new tab) <ExternalLink size={16}/></a>
  </article></>;
}

function Assistant({ go, readControls }) {
  const [selected, setSelected] = useState(null);
  return <><p className="lede">Choose a sample question to preview a source-grounded answer.</p><div className="panel stack"><p className="eyebrow"><Sparkles size={16}/> Scripted assistant preview</p><div className="actions">{answers.map((item, index) => <button className="secondary" aria-pressed={selected === index} key={item.question} onClick={() => setSelected(index)}>{item.question}</button>)}</div>
    <div aria-live="polite">{selected !== null && <p>{answers[selected].answer}</p>}</div>
    {selected !== null && <><details><summary>Preview the agent workflow</summary><ol className="notes below"><li>Identify the question and choose the relevant lesson.</li><li>Retrieve the supporting notes, chart values, or paper excerpt.</li><li>Verify the evidence and calculate chart answers from trusted values.</li><li>Present the answer in the learner’s preferred format with a link to the source.</li></ol><p>These steps illustrate the planned workflow using a prepared example.</p></details>{readControls(answers[selected].answer)}<button className="text-button" onClick={() => go(answers[selected].source)}>Open source <ArrowRight size={16}/></button></>}
  </div></>;
}
