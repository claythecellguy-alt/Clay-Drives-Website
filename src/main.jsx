import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const PHONE_DISPLAY = '250-214-0044';
const PHONE_LINK = '12502140044';
const FINANCE_URL = 'https://www.kamloopsram.com/finance-application/';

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
          <a href="#inventory">Live Inventory</a><a href="#financing">Financing</a><a href="#services">How it works</a><a href="#calculator">Calculator</a><a href="#about">About</a>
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
              <a className="btn secondary" href="#financing">Get Pre-Approved</a>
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

        <section id="inventory" className="section dark inventory-gateway-section">
          <div className="section-heading left gateway-heading">
            <span>LIVE DEALERSHIP INVENTORY</span>
            <h2>Shop the full Kamloops Ram inventory — live.</h2>
            <p>Browse the dealership's current inventory directly from Clay Drives. New arrivals, price changes and sold units are managed on Kamloops Ram's live inventory, so you are always looking at the latest available selection.</p>
          </div>

          <div className="gateway-hero-card">
            <div>
              <div className="gateway-kicker">KAMLOOPS RAM · LIVE INVENTORY</div>
              <h3>See everything available right now.</h3>
              <p>Open the full dealership inventory, then text Clay with the vehicle, stock number or screenshot you like. Clay will take it from there.</p>
            </div>
            <div className="gateway-actions">
              <a className="btn primary" href="https://www.kamloopsram.com/inventory/" target="_blank" rel="noreferrer">View All Inventory ↗</a>
              <a className="btn secondary" href={`sms:${PHONE_LINK}?&body=${encodeURIComponent('Hi Clay — I am shopping the Kamloops Ram inventory from claydrives.ca. Can you help me find the right vehicle?')}`}>Text Clay</a>
            </div>
          </div>

          <div className="gateway-grid">
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/new/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">NEW</span><h3>New Vehicles</h3><p>Shop brand-new Ram, Jeep, Dodge and Chrysler inventory.</p><strong>Browse New ↗</strong>
            </a>
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/used/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">USED</span><h3>Pre-Owned</h3><p>Cars, trucks and SUVs across multiple makes and price ranges.</p><strong>Browse Pre-Owned ↗</strong>
            </a>
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/newspecials/ram-1500-kamloops-british-columbia-c1m58mo310vlp/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">1500</span><h3>Ram 1500</h3><p>Half-ton capability, comfort and current new-truck offers.</p><strong>Shop Ram 1500 ↗</strong>
            </a>
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/newspecials/ram-2500-kamloops-british-columbia-m58mo549vlp/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">2500</span><h3>Ram 2500 HD</h3><p>Heavy-duty towing, hauling and work-ready configurations.</p><strong>Shop Ram 2500 ↗</strong>
            </a>
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/new-2026-ram-3500-kamloops-british-columbia-c1y2026m58mo742vlp/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">3500</span><h3>Ram 3500 HD</h3><p>Serious heavy-duty capability, including Cummins-equipped trucks.</p><strong>Shop Ram 3500 ↗</strong>
            </a>
            <a className="gateway-card" href="https://www.kamloopsram.com/inventory/jeep-wrangler-kamloops-british-columbia-m16mo969vlp/" target="_blank" rel="noreferrer">
              <span className="gateway-icon">4×4</span><h3>Jeep Wrangler</h3><p>Trail-ready 4x4 inventory for BC adventures.</p><strong>Shop Wrangler ↗</strong>
            </a>
          </div>

          <div className="gateway-footer">
            <div><strong>Found one you like?</strong><span>Send Clay the stock number or vehicle link for direct help.</span></div>
            <a className="btn gold" href={`sms:${PHONE_LINK}?&body=${encodeURIComponent('Hi Clay — I found a vehicle in the Kamloops Ram inventory. Here is the stock number / link: ')}`}>Send Vehicle to Clay</a>
            <a className="gateway-finance-link" href="#financing">Secure Financing →</a>
          </div>
        </section>

        <section id="financing" className="section finance-section">
          <div className="finance-copy">
            <span className="eyebrow">SECURE FINANCING</span>
            <h2>Apply online through Kamloops Ram's secure finance application.</h2>
            <p>Your credit application may include sensitive personal and financial information. For privacy and security, Clay Drives does not collect, store or email your SIN, date of birth, income or credit details.</p>
            <div className="finance-security-list">
              <div><strong>01</strong><span>Start from Clay Drives</span></div>
              <div><strong>02</strong><span>Complete the secure Kamloops Ram application</span></div>
              <div><strong>03</strong><span>Text Clay when you've submitted it</span></div>
            </div>
          </div>
          <div className="finance-card">
            <div className="finance-lock" aria-hidden="true">🔒</div>
            <div className="finance-badge">KAMLOOPS RAM · SECURE APPLICATION</div>
            <h3>Ready to get pre-approved?</h3>
            <p>The button below opens the dealership's official HTTPS finance application in a new tab. Your sensitive information stays in the dealership's finance process — not on Clay Drives.</p>
            <a className="btn gold full" href={FINANCE_URL} target="_blank" rel="noreferrer">Open Secure Finance Application ↗</a>
            <a className="btn finance-text full" href={`sms:${PHONE_LINK}?&body=${encodeURIComponent('Hi Clay — I submitted the Kamloops Ram finance application from claydrives.ca. Please let me know the next step.')}`}>I Applied — Text Clay</a>
            <small>Do not email SIN or other sensitive credit information. If you need help before applying, call or text Clay directly.</small>
          </div>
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

      <footer><div className="brand footer-brand"><span className="brand-mark">CD</span><span><strong>CLAY DRIVES</strong><small>Kamloops, British Columbia</small></span></div><p>Personal vehicle assistance for Kamloops and Interior BC.</p><div className="footer-links"><a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a><a href={`sms:${PHONE_LINK}`}>Text Clay</a><a href="#financing">Secure Financing</a><a href="#top">Back to top ↑</a></div><small className="legal">Payment estimates are for illustration only and are not an offer of credit. Financing is subject to approval. Taxes, fees and vehicle-specific terms may apply.</small></footer>
      <div className="mobile-bar"><a href={`tel:${PHONE_LINK}`}>Call</a><a href="#financing">Apply</a><a href="#vehicle-request">Find a Vehicle</a></div>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
