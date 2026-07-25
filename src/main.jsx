import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const PHONE_DISPLAY = '250-214-0044';
const PHONE_LINK = '12502140044';

const inventory = [
  { id: 1, year: '2025', make: 'Chevrolet', model: 'Silverado 1500', trim: 'Trail Boss', type: 'Truck', km: 'Low km', note: 'Duramax capability' },
  { id: 2, year: '2025', make: 'GMC', model: 'Terrain', trim: 'Elevation', type: 'SUV', km: 'Like new', note: 'Smart everyday value' },
  { id: 3, year: '2024', make: 'Cadillac', model: 'LYRIQ', trim: 'Sport AWD', type: 'EV', km: 'Premium', note: 'Luxury electric' },
  { id: 4, year: '2024', make: 'Toyota', model: 'Corolla', trim: 'Hybrid', type: 'Hybrid', km: 'Efficient', note: 'Outstanding economy' },
  { id: 5, year: '2024', make: 'Chevrolet', model: 'Colorado', trim: 'ZR2', type: 'Truck', km: 'Adventure ready', note: 'Serious off-road hardware' },
  { id: 6, year: '2023', make: 'Buick', model: 'Envision', trim: 'Avenir AWD', type: 'SUV', km: 'Luxury value', note: 'Quiet and refined' }
];

const trustPoints = [
  ['Local knowledge', 'Kamloops and Interior BC vehicle guidance from someone who understands the market.'],
  ['No-pressure approach', 'Clear answers, practical options and a process built around your needs.'],
  ['One point of contact', 'From search and trade-in to financing and delivery, you deal directly with Clay.']
];

function money(value) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(value || 0);
}

function App() {
  const [filter, setFilter] = useState('All');
  const [price, setPrice] = useState(50000);
  const [down, setDown] = useState(5000);
  const [trade, setTrade] = useState(0);
  const [rate, setRate] = useState(5.49);
  const [months, setMonths] = useState(84);
  const [form, setForm] = useState({ name: '', phone: '', vehicle: '', budget: '', notes: '' });

  const filtered = filter === 'All' ? inventory : inventory.filter(v => v.type === filter);
  const payment = useMemo(() => {
    const principal = Math.max(0, Number(price) - Number(down) - Number(trade));
    const monthlyRate = Number(rate) / 100 / 12;
    if (!principal || !months) return 0;
    if (!monthlyRate) return principal / Number(months);
    return principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -Number(months)));
  }, [price, down, trade, rate, months]);

  const submitLead = (e) => {
    e.preventDefault();
    const body = `Hi Clay — I found you on claydrives.ca.%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AVehicle: ${encodeURIComponent(form.vehicle)}%0ABudget/payment: ${encodeURIComponent(form.budget)}%0ANotes: ${encodeURIComponent(form.notes)}`;
    window.location.href = `sms:${PHONE_LINK}?&body=${body}`;
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Clay Drives home">
          <span className="brand-mark">CD</span>
          <span><strong>CLAY DRIVES</strong><small>Kamloops Vehicle Specialist</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#inventory">Inventory</a><a href="#services">How it works</a><a href="#calculator">Calculator</a><a href="#about">About</a>
        </nav>
        <a className="header-cta" href={`tel:${PHONE_LINK}`}>Call {PHONE_DISPLAY}</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow"></div>
          <div className="hero-copy">
            <div className="eyebrow">GREAT VEHICLES. HONEST SERVICE. REAL RESULTS.</div>
            <h1>Find your next vehicle.<br/><span>Without the runaround.</span></h1>
            <p>Proudly serving Kamloops, Merritt, Kelowna and the entire Interior BC with hand-picked inventory, fast approvals and straight-up deals.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#vehicle-request">Find My Vehicle</a>
              <a className="btn secondary" href={`sms:${PHONE_LINK}?&body=Hi%20Clay%20%E2%80%94%20I%20found%20you%20on%20claydrives.ca%20and%20I%20need%20help%20finding%20a%20vehicle.`}>Text Clay</a>
            </div>
            <div className="hero-proof"><span>✓ Local Kamloops service</span><span>✓ Trade-in support</span><span>✓ Financing guidance</span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>300+</strong><span>customers helped</span></div>
          <div><strong>Kamloops</strong><span>locally focused</span></div>
          <div><strong>Direct</strong><span>one-on-one service</span></div>
          <div><strong>All types</strong><span>truck · SUV · EV · car</span></div>
        </section>

        <section id="services" className="section light">
          <div className="section-heading"><span>THE CLAY DRIVES DIFFERENCE</span><h2>A better process starts with better questions.</h2><p>Instead of forcing you into the vehicle that happens to be closest, we start with how you actually drive, what you value and what fits your budget.</p></div>
          <div className="three-grid">
            {trustPoints.map(([title, text], i) => <article className="feature-card" key={title}><div className="number">0{i+1}</div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="inventory" className="section dark">
          <div className="section-heading left"><span>INVENTORY READY</span><h2>Start with a category. Clay can source the right fit.</h2></div>
          <div className="filters">{['All','Truck','SUV','EV','Hybrid'].map(x => <button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div>
          <div className="inventory-grid">
            {filtered.map(v => <article className="vehicle-card" key={v.id}>
              <div className={`vehicle-art ${v.type.toLowerCase()}`}><span>{v.type}</span><div className="vehicle-silhouette">▰</div></div>
              <div className="vehicle-body"><div className="vehicle-meta">{v.year} · {v.km}</div><h3>{v.make} {v.model}</h3><p>{v.trim}</p><div className="vehicle-footer"><span>{v.note}</span><a href={`sms:${PHONE_LINK}?&body=${encodeURIComponent(`Hi Clay — tell me about the ${v.year} ${v.make} ${v.model} ${v.trim}.`)}`}>Ask Clay →</a></div></div>
            </article>)}
          </div>
          <p className="inventory-note">Sample inventory layout. Replace these cards with live units, Marketplace links or your dealership inventory feed whenever you are ready.</p>
        </section>

        <section id="calculator" className="section calculator-section">
          <div className="calculator-copy"><span className="eyebrow dark-text">PAYMENT PLANNING</span><h2>Know the numbers before you shop.</h2><p>Use this estimator to build a practical target. Final payments depend on taxes, fees, credit approval, lender terms and the specific vehicle.</p><div className="calc-result"><small>Estimated bi-weekly payment</small><strong>{money(payment * 12 / 26)}</strong><span>Approx. {money(payment)} monthly</span></div></div>
          <div className="calculator-card">
            <label>Vehicle price<input type="number" value={price} onChange={e=>setPrice(e.target.value)} /></label>
            <div className="two-col"><label>Down payment<input type="number" value={down} onChange={e=>setDown(e.target.value)} /></label><label>Trade equity<input type="number" value={trade} onChange={e=>setTrade(e.target.value)} /></label></div>
            <div className="two-col"><label>Interest rate (%)<input type="number" step="0.01" value={rate} onChange={e=>setRate(e.target.value)} /></label><label>Term<select value={months} onChange={e=>setMonths(e.target.value)}><option value="48">48 months</option><option value="60">60 months</option><option value="72">72 months</option><option value="84">84 months</option><option value="96">96 months</option></select></label></div>
            <a className="btn primary full" href={`sms:${PHONE_LINK}?&body=${encodeURIComponent(`Hi Clay — I used your calculator. Vehicle price ${money(price)}, down ${money(down)}, trade ${money(trade)}, ${rate}% for ${months} months. Can you help me find options?`)}`}>Send My Numbers to Clay</a>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-photo-wrap">
            <div className="about-photo">
              <img src="/clay-real.jpg" alt="Clay Ganton of Clay Drives" />
            </div>
            <div className="about-photo-tag"><strong>CLAY DRIVES</strong><span>Trusted. Local. Easy to deal with.</span></div>
          </div>
          <div className="about-copy"><span className="eyebrow">MEET CLAY</span><h2>Local advice. Real follow-through.</h2><p>Clay Drives is built around a simple idea: vehicle shopping should feel informed, straightforward and personal. Whether you need a work truck, family SUV, first commuter, performance car or efficient hybrid, Clay helps narrow the market and make the next step clear.</p><p>Expect timely communication, honest guidance and one person who stays accountable from the first message through delivery.</p><a className="text-link" href={`tel:${PHONE_LINK}`}>Call Clay at {PHONE_DISPLAY} →</a></div>
        </section>

        <section id="vehicle-request" className="section lead-section">
          <div className="lead-copy"><span className="eyebrow">VEHICLE CONCIERGE</span><h2>Tell Clay what the perfect fit looks like.</h2><p>Complete the quick form and your phone will open a prepared text message. Review it, press send, and Clay will take it from there.</p></div>
          <form className="lead-form" onSubmit={submitLead}>
            <div className="two-col"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="First and last name" /></label><label>Best phone number<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="250-555-1234" /></label></div>
            <label>What vehicle are you looking for?<input required value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} placeholder="Example: 2024+ half-ton diesel crew cab" /></label>
            <label>Budget or preferred payment<input value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} placeholder="Example: under $650 bi-weekly" /></label>
            <label>Must-haves, trade details or timing<textarea rows="4" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Leather, towing package, AWD, trade-in, buying this month..." /></label>
            <button className="btn gold full" type="submit">Prepare My Text to Clay</button>
          </form>
        </section>
      </main>

      <footer><div className="brand footer-brand"><span className="brand-mark">CD</span><span><strong>CLAY DRIVES</strong><small>Kamloops, British Columbia</small></span></div><p>Personal vehicle assistance for Kamloops and Interior BC.</p><div className="footer-links"><a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a><a href={`sms:${PHONE_LINK}`}>Text Clay</a><a href="#top">Back to top ↑</a></div><small className="legal">Payment estimates are for illustration only and are not an offer of credit. Financing is subject to approval. Taxes, fees and vehicle-specific terms may apply.</small></footer>
      <div className="mobile-bar"><a href={`tel:${PHONE_LINK}`}>Call</a><a href={`sms:${PHONE_LINK}?&body=Hi%20Clay%20%E2%80%94%20I%20found%20you%20on%20claydrives.ca.`}>Text Clay</a><a href="#vehicle-request">Find a Vehicle</a></div>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
