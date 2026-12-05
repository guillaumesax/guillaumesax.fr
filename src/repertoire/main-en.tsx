import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, Ban, Check, Download, Heart, Mail, Search, ShoppingBag, TrendingUp, X } from 'lucide-react';
import { normalize, parseCSV, SHEET_URL, songsFromRows } from './catalog';
import type { Energy, Song } from './catalog';
import { isTrending } from './trends';
import { togglePick, selectionTextEn } from './preferences';
import type { Choice, Picks } from './preferences';
import snapshot from './snapshot.json';
import './repertoire.css';

const moods = [
  { id: 'CALME', label: 'Calm', description: 'Soft and relaxed', className: 'calme' },
  { id: 'COOL', label: 'Laid-back', description: 'Easy groove', className: 'cool' },
  { id: 'ENTRAÎNANT', label: 'Upbeat', description: 'Lively and festive', className: 'entrainant' },
] as const;
const styleLabels: Record<string, string> = { 'SPÉCIAL SAX': 'Saxophone specials', 'LATINO': 'Latin', 'DANCE': 'Dance', 'JAZZ': 'Jazz', 'POP': 'Pop' };
const styleLabel = (style: string) => styleLabels[style.toUpperCase()] || style;
const storageKey = 'guillaume-sax-preferences-v2';
function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved && typeof saved === 'object' && saved.picks && typeof saved.picks === 'object') {
      const picks: Picks = {};
      for (const entry of Object.values(saved.picks) as unknown[]) {
        const p = entry as { choice?: string; song?: Song } | null;
        if (p && ['wish', 'avoid'].includes(p.choice || '') && typeof p.song?.id === 'string' && typeof p.song?.title === 'string') picks[p.song.id] = { song: p.song, choice: p.choice as Choice };
      }
      return { picks, names: typeof saved.names === 'string' ? saved.names : '', date: typeof saved.date === 'string' ? saved.date : '', notes: typeof saved.notes === 'string' ? saved.notes : '' };
    }
    const old = JSON.parse(localStorage.getItem('guillaume-sax-repertoire-favorites-v1') || '[]');
    const picks: Picks = {};
    if (Array.isArray(old)) for (const song of snapshot.songs as Song[]) if (old.includes(song.id)) picks[song.id] = { song, choice: 'wish' };
    return { picks, names: '', date: '', notes: '' };
  } catch { return { picks: {} as Picks, names: '', date: '', notes: '' }; }
}
function App() {
  const [songs, setSongs] = useState<Song[]>(snapshot.songs as Song[]);
  const [saved, setSaved] = useState(readSaved);
  const [energy, setEnergy] = useState<'all' | Energy>('all');
  const [search, setSearch] = useState('');
  const [style, setStyle] = useState('all');
  const [view, setView] = useState<'all' | Choice>('all');
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyTrending, setOnlyTrending] = useState(false);
  const [limit, setLimit] = useState(18);
  const [sync, setSync] = useState<'loading' | 'live' | 'saved'>('loading');
  const [notice, setNotice] = useState('');
  const [storageError, setStorageError] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    fetch(SHEET_URL, { signal: controller.signal, credentials: 'omit' })
      .then(response => { if (!response.ok) throw new Error(); return response.text(); })
      .then(csv => { const fresh = songsFromRows(parseCSV(csv)); if (!fresh.length) throw new Error(); setSongs(fresh); setSync('live'); })
      .catch(() => setSync('saved')).finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { setStorageError(true); } }, [saved]);
  useEffect(() => { if (dialogOpen) dialog.current?.showModal(); else dialog.current?.close(); }, [dialogOpen]);
  const picks = saved.picks;
  const wish = Object.values(picks).filter(p => p.choice === 'wish');
  const avoid = Object.values(picks).filter(p => p.choice === 'avoid');
  const total = wish.length + avoid.length;
  const toggle = (song: Song, choice: Choice) => {
    const current = picks[song.id]?.choice;
    setSaved(previous => ({ ...previous, picks: togglePick(previous.picks, song, choice) }));
    setNotice(current === choice ? `${song.title}: selection removed.` : `${song.title}: ${choice === 'wish' ? 'requested' : 'do not play'}${current ? ', moved from the other list' : ''}.`);
  };
  const styles = useMemo(() => [...new Set(songs.map(song => song.style).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'en')), [songs]);
  const filtered = useMemo(() => songs.filter(song => (energy === 'all' || song.energy === energy) && (style === 'all' || song.style === style) && (view === 'all' || picks[song.id]?.choice === view) && (!onlyTrending || isTrending(song)) && (!onlyNew || song.isNew) && normalize(`${song.title} ${song.artist}`).includes(normalize(search))), [songs, energy, style, view, onlyTrending, onlyNew, search, picks]);
  const reset = () => { setEnergy('all'); setStyle('all'); setSearch(''); setView('all'); setOnlyNew(false); setOnlyTrending(false); setLimit(18); };
  const text = selectionTextEn(picks, saved.names, saved.date, saved.notes);
  const copy = async () => { try { await navigator.clipboard.writeText(text); setNotice('Both lists have been copied. Paste them into your message to Guillaume.'); } catch { setNotice('Copying is unavailable in this browser. Download the file instead.'); } };
  const download = () => { const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'music-preferences-guillaume-sax.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setNotice('Both lists have been downloaded.'); };
  const openReview = () => { setNotice(''); setDialogOpen(true); };
  return <div>
    <a className="skip-link" href="#repertoire">Skip to songs</a>
    <header className="topbar"><a className="brand" href="#">Guillaume <em>Sax</em></a><button className="review-button" onClick={openReview}><ShoppingBag size={17} aria-hidden="true" /> My choices <span>{total}</span></button></header>
    <main className="wrap">
      <section className="intro"><p className="eyebrow">WEDDING MUSIC PLANNING</p><h1>Your music <em>preferences.</em></h1><p>Choose the songs you would like to hear and those you would prefer to avoid. Then send both lists to Guillaume.</p></section>
      <div className="workspace">
        <section id="repertoire" className="catalogue" aria-label="Music catalogue">
          <button className="trending-filter" aria-pressed={onlyTrending} onClick={() => { const next = !onlyTrending; reset(); setOnlyTrending(next); }}><TrendingUp size={24} aria-hidden="true" /><span className="trending-copy"><strong>Trending now</strong><small>{songs.filter(isTrending).length} songs</small></span>{onlyTrending && <Check size={15} aria-hidden="true" />}</button>
          <div className="energy-filters" aria-label="Filter by energy"><button aria-pressed={energy === 'all'} onClick={() => { setEnergy('all'); setLimit(18); }}><strong>All</strong><span>{songs.length} songs</span></button>{moods.map(mood => <button className={mood.className} key={mood.id} aria-pressed={energy === mood.id} onClick={() => { setEnergy(mood.id); setLimit(18); }}><strong>{mood.label}<span className="energy-bars" aria-hidden="true"><i /><i /><i /></span></strong><span>{mood.description}</span></button>)}</div>
          <div className="search-row"><label className="search-field"><Search size={18} aria-hidden="true" /><span className="sr-only">Search for a song or artist</span><input type="search" placeholder="Search songs or artists…" value={search} onChange={event => { setSearch(event.target.value); setLimit(18); }} /></label><label className="style-field"><span className="sr-only">Music style</span><select value={style} onChange={event => { setStyle(event.target.value); setLimit(18); }}><option value="all">All styles</option>{styles.map(value => <option key={value} value={value}>{styleLabel(value)}</option>)}</select></label></div>
          <div className="view-filters"><div aria-label="Filter by selection">{([{id:'all',label:'All songs'},{id:'wish',label:'Requested'},{id:'avoid',label:'Do not play'}] as const).map(item => <button key={item.id} aria-pressed={view === item.id} onClick={() => { setView(item.id); setLimit(18); }}>{item.label}</button>)}</div>{songs.some(song => song.isNew) && <label className="new-filter"><input type="checkbox" checked={onlyNew} onChange={event => { setOnlyNew(event.target.checked); setLimit(18); }} /> New additions</label>}</div>
          <div className="list-heading"><span role="status">{filtered.length} song{filtered.length !== 1 ? 's' : ''}</span><span className="choices-legend"><Heart size={12} aria-hidden="true" /> Yes <Ban size={12} aria-hidden="true" /> No</span></div>
          <div className="song-list">{filtered.slice(0, limit).map(song => <article key={song.id} className={`song-row ${picks[song.id]?.choice || ''}`}><div className="song-info"><h2>{song.title}{song.isNew && <span className="new-badge">New</span>}</h2><p>{song.artist || 'Artist not specified'}</p><div className="song-meta">{song.style && <span>{styleLabel(song.style)}</span>}<span className={moods.find(mood => mood.id === song.energy)?.className || ''}>{moods.find(mood => mood.id === song.energy)?.label || 'Energy not specified'}</span></div></div><div className="song-actions"><button className="wish-action" aria-label={`Request ${song.title}`} aria-pressed={picks[song.id]?.choice === 'wish'} onClick={() => toggle(song, 'wish')}><Heart size={17} aria-hidden="true" fill={picks[song.id]?.choice === 'wish' ? 'currentColor' : 'none'} /><span>Request</span></button><button className="avoid-action" aria-label={`Do not play ${song.title}`} aria-pressed={picks[song.id]?.choice === 'avoid'} onClick={() => toggle(song, 'avoid')}><Ban size={17} aria-hidden="true" /><span>Avoid</span></button></div></article>)}</div>
          {!filtered.length && <div className="empty-state"><p>No songs match these filters.</p><button onClick={reset}>Show all songs</button></div>}
          {filtered.length > limit && <button className="load-more" onClick={() => setLimit(limit + 18)}>Show more songs <ArrowDown size={16} aria-hidden="true" /></button>}
          <div className="library-footer"><span>{Math.min(limit, filtered.length)} of {filtered.length}</span><span>{sync === 'live' ? 'Catalogue up to date' : sync === 'loading' ? 'Updating…' : `Saved copy from ${new Date(snapshot.syncedAt).toLocaleDateString('en-GB')} · live update unavailable`}</span></div>
        </section>
        <aside className="summary" aria-label="Your selection summary"><p className="eyebrow">YOUR SELECTION</p><h2>My choices <span>{total}</span></h2><div className="summary-count wish-count"><Heart size={18} aria-hidden="true" /><span>Requested</span><strong>{wish.length}</strong></div><div className="summary-count avoid-count"><Ban size={18} aria-hidden="true" /><span>Do not play</span><strong>{avoid.length}</strong></div><p>A song can appear on only one list. Select it again to remove it.</p><button className="primary-button" onClick={openReview}>Review and send <ArrowRight size={16} aria-hidden="true" /></button><small>{storageError ? 'Saving is unavailable. Download your choices before leaving this page.' : 'Your choices are saved in this browser. They are not sent automatically.'}</small></aside>
      </div>
    </main><footer className="footer wrap"><span>Guillaume Sax · Music planning</span><a href="mailto:contact@guillaumesax.fr">contact@guillaumesax.fr</a></footer>
    <div className="mobile-summary"><span><Heart size={15} aria-hidden="true" /> {wish.length}<Ban size={15} aria-hidden="true" /> {avoid.length}</span><button onClick={openReview}>Review my choices <ArrowRight size={15} aria-hidden="true" /></button></div>
    <div className="sr-only" role="status" aria-live="polite">{notice}</div>
    <dialog ref={dialog} className="selection-dialog" aria-labelledby="selection-title" onCancel={() => setDialogOpen(false)} onClose={() => setDialogOpen(false)}>
      <div className="dialog-top"><p className="eyebrow">SUMMARY</p><button className="icon-button" aria-label="Close summary" onClick={() => setDialogOpen(false)}><X size={22} /></button></div><h2 id="selection-title">Your music choices</h2><p className="share-help">{storageError ? "Saving is unavailable: download your lists before leaving this page." : "Saved in this browser. Nothing is sent until you share it."}</p>
      <div className="review-lists">{([{choice:'wish',label:'Requested songs',items:wish},{choice:'avoid',label:'Do not play · blacklist',items:avoid}] as const).map(group => <section key={group.choice}><h3 className={group.choice}>{group.choice === 'wish' ? <Heart size={17} aria-hidden="true" /> : <Ban size={17} aria-hidden="true" />}{group.label}<span>{group.items.length}</span></h3>{group.items.length ? <ul>{group.items.map(({song}) => <li key={song.id}><div><strong>{song.title}</strong><small>{song.artist}</small></div><button className="icon-button" aria-label={`Remove ${song.title} from ${group.choice === 'wish' ? 'requested songs' : 'do-not-play songs'}`} onClick={() => toggle(song, group.choice)}><X size={16} /></button></li>)}</ul> : <p className="empty-list">No songs selected.</p>}</section>)}</div>
      <div className="details-fields"><label>Your first names<input autoComplete="off" value={saved.names} maxLength={120} placeholder="e.g. Alex and Sam" onChange={e => setSaved({...saved, names:e.target.value})} /></label><label>Wedding date<input type="date" value={saved.date} onChange={e => setSaved({...saved, date:e.target.value})} /></label><label className="notes-field">Notes <span>(optional)</span><textarea rows={3} maxLength={3000} value={saved.notes} placeholder="A song for a particular moment, an artist to avoid…" onChange={e => setSaved({...saved, notes:e.target.value})} /></label></div>
      <div className="share-actions"><button className="primary-button" onClick={copy}>Copy both lists <Check size={16} aria-hidden="true" /></button><button className="secondary-button" onClick={download}><Download size={16} aria-hidden="true" /> Download</button></div><a className="email-action" href={`mailto:contact@guillaumesax.fr?subject=${encodeURIComponent(`Music preferences${saved.names ? ` — ${saved.names}` : ''}`)}&body=${encodeURIComponent(text)}`}><Mail size={16} aria-hidden="true" /> Prepare an email to Guillaume</a><p className="share-help">The email opens in your mail app. If the lists are missing, paste them into the message or attach the downloaded file.</p><p className="dialog-notice" role="status">{notice}</p>
    </dialog>
  </div>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
