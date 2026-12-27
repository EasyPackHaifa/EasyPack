import React, { useMemo, useState } from 'react';

const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    package: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/><path d="m7.5 5.5 9 5"/></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15"/><path d="M15 6v15"/></>,
    car: <><path d="m5 11 1.5-5h11L19 11"/><path d="M3 11h18v7H3z"/><path d="M6 18v2m12-2v2"/><circle cx="7" cy="15" r="1"/><circle cx="17" cy="15" r="1"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7.6 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.6 1.9Z"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function App() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', vehicle: '', experience: '', availability: '', message: '', consent: false });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink = useMemo(() => {
    if (!WHATSAPP_NUMBER) return '';
    const text = encodeURIComponent('שלום EasyPack, אשמח לקבל פרטים נוספים לגבי משרת נהג/ת חלוקה.');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }, []);

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!FORM_ENDPOINT) {
      setError('טופס ההרשמה עדיין לא חובר. אפשר לפנות למנהל האתר כדי להשלים את ההגדרה.');
      return;
    }
    setStatus('sending');
    const payload = {
      _subject: `פנייה חדשה למשרת נהג/ת חלוקה – ${form.name}`,
      שם: form.name,
      טלפון: form.phone,
      עיר: form.city,
      רכב: form.vehicle,
      ניסיון: form.experience || 'לא צוין',
      זמינות: form.availability || 'לא צוינה',
      הודעה: form.message || 'ללא הודעה נוספת'
    };
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result?.errors?.[0]?.message || 'לא הצלחנו לשלוח את הטופס. אפשר לנסות שוב או ליצור קשר בוואטסאפ.');
      }
      setStatus('success');
      setForm({ name: '', phone: '', city: '', vehicle: '', experience: '', availability: '', message: '', consent: false });
    } catch (err) {
      setStatus('error');
      setError(err.message || 'אירעה שגיאה בשליחת הטופס.');
    }
  };

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="EasyPack - לעמוד הבית">
            <span className="brand-mark"><Icon name="package" size={25} /></span>
            <span className="brand-name">Easy<span>Pack</span></span>
          </a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="פתיחת תפריט"><Icon name="menu" /></button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#about" onClick={() => setMenuOpen(false)}>על התפקיד</a>
            <a href="#requirements" onClick={() => setMenuOpen(false)}>מה צריך?</a>
            <a href="#apply" className="nav-cta" onClick={() => setMenuOpen(false)}>להגשת מועמדות <Icon name="arrow" size={16}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="pulse"></span> מתרחבים ומגייסים באזור חיפה והסביבה</div>
              <h1>אוהבים את הדרך?<br/><span>בואו לעבוד איתנו.</span></h1>
              <p className="hero-lead">EasyPack מתרחבת ומחפשת נהגי ונהגות חלוקה אחראיים, שירותיים ואמינים. הצטרפו לעבודה דינמית עם עצמאות ותנועה לאורך היום.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#apply">אני רוצה להצטרף <Icon name="arrow" size={18}/></a>
                <a className="button button-ghost" href="#about">לפרטים על המשרה</a>
              </div>
              <div className="hero-notes">
                <span><Icon name="map" size={17}/> חיפה והסביבה</span>
                <span><Icon name="car" size={17}/> עם רכב פרטי</span>
                <span><Icon name="people" size={17}/> צוות קטן ומשפחתי</span>
              </div>
            </div>
            <div className="hero-art" aria-label="איור חבילות משלוח">
              <div className="art-orbit orbit-a"></div><div className="art-orbit orbit-b"></div>
              <div className="floating-tag tag-top"><span className="tag-dot"></span> מצטרפים לדרך</div>
              <div className="parcel parcel-back"><div className="parcel-tape"></div><span>EP</span></div>
              <div className="parcel parcel-main"><div className="parcel-tape"></div><div className="parcel-label"><b>EasyPack</b><small>DELIVERY</small><i></i><i></i></div></div>
              <div className="floating-tag tag-bottom"><Icon name="check" size={16}/> כל יום, דרך חדשה</div>
              <div className="spark spark-one">✦</div><div className="spark spark-two">✳</div>
            </div>
          </div>
          <div className="hero-bottom"><div className="container bottom-inner"><span>הצעד הבא שלך מתחיל כאן</span><a href="#about" aria-label="גלילה לפרטים"><Icon name="arrow" size={18}/></a></div></div>
        </section>

        <section className="intro section" id="about">
          <div className="container">
            <div className="section-kicker">בואו להכיר את EasyPack</div>
            <div className="intro-grid">
              <h2>לא רק מוסרים חבילות.<br/><span>מביאים דברים טובים עד הדלת.</span></h2>
              <p>אנחנו עוסקים בחלוקת חבילות ומשלוחים באזור חיפה והסביבה, ומתרחבים כדי לתת שירות מצוין לעוד לקוחות. עכשיו אנחנו מחפשים אנשים טובים שיצטרפו אלינו לדרך.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card"><div className="feature-icon"><Icon name="map"/></div><h3>עבודה באזור הצפון</h3><p>חלוקת חבילות בחיפה וביישובים הסמוכים.</p></article>
              <article className="feature-card"><div className="feature-icon"><Icon name="clock"/></div><h3>יום עבודה דינמי</h3><p>עבודה בתנועה, עצמאות ואחריות אישית.</p></article>
              <article className="feature-card"><div className="feature-icon"><Icon name="people"/></div><h3>מצטרפים לצוות</h3><p>הזדמנות להיות חלק מעסק בצמיחה.</p></article>
            </div>
          </div>
        </section>

        <section className="requirements section" id="requirements">
          <div className="container requirements-grid">
            <div className="requirements-copy">
              <div className="section-kicker light-kicker">מתאימים לתפקיד?</div>
              <h2>מה אנחנו מחפשים?</h2>
              <p>אנשים שאפשר לסמוך עליהם, שאוהבים לעבוד באופן עצמאי ויודעים לתת שירות טוב.</p>
              <a className="button button-light" href="#apply">נשמע מתאים? הגישו מועמדות <Icon name="arrow" size={18}/></a>
            </div>
            <div className="requirements-list">
              <div className="requirement"><span className="req-check"><Icon name="check" size={17}/></span><div><b>רכב פרטי זמין</b><small>נדרש רכב מתאים לביצוע החלוקה.</small></div></div>
              <div className="requirement"><span className="req-check"><Icon name="check" size={17}/></span><div><b>רישיון נהיגה בתוקף</b><small>יכולת נהיגה עצמאית ובטוחה.</small></div></div>
              <div className="requirement"><span className="req-check"><Icon name="check" size={17}/></span><div><b>אחריות ויחסי אנוש טובים</b><small>אמינות, סדר ויחס שירותי ללקוחות.</small></div></div>
              <div className="requirement"><span className="req-check"><Icon name="check" size={17}/></span><div><b>היכרות עם אזור חיפה והסביבה</b><small>יתרון להיכרות עם כבישי ואזורי הצפון.</small></div></div>
            </div>
          </div>
        </section>

        <section className="apply section" id="apply">
          <div className="container apply-grid">
            <div className="apply-aside">
              <div className="section-kicker">הצעד הראשון</div>
              <h2>רוצים להצטרף<br/><span>ל-EasyPack?</span></h2>
              <p>השאירו פרטים ונחזור אליכם בהקדם כדי לספר עוד על העבודה ולבדוק התאמה.</p>
              <div className="aside-note"><span className="aside-icon"><Icon name="shield" size={20}/></span><span><b>הפרטים שלכם נשארים אצלנו</b><small>נשתמש במידע רק לצורך בחינת המועמדות ויצירת קשר.</small></span></div>
              {whatsappLink && <a className="whatsapp-link" href={whatsappLink} target="_blank" rel="noreferrer"><Icon name="phone" size={18}/> מעדיפים לדבר? כתבו לנו בוואטסאפ</a>}
            </div>
            <div className="form-card">
              {status === 'success' ? (
                <div className="success-state">
                  <div className="success-icon"><Icon name="check" size={34}/></div>
                  <h3>קיבלנו את הפרטים!</h3>
                  <p>תודה שפניתם ל-EasyPack. הפרטים נשלחו בהצלחה ונחזור אליכם בהקדם.</p>
                  <button className="button button-primary" onClick={() => setStatus('idle')}>שליחת מועמדות נוספת</button>
                </div>
              ) : (
                <>
                  <div className="form-heading"><div><h3>טופס הגשת מועמדות</h3><p>כמה פרטים קצרים ונחזור אליכם.</p></div><span className="form-step">01 <i>/</i> 01</span></div>
                  <form onSubmit={submit}>
                    <div className="form-row">
                      <label>שם מלא <span>*</span><input name="name" value={form.name} onChange={update} placeholder="איך קוראים לך?" required minLength="2" autoComplete="name"/></label>
                      <label>מספר טלפון <span>*</span><input name="phone" value={form.phone} onChange={update} placeholder="050-000-0000" required inputMode="tel" autoComplete="tel" pattern="[0-9+()\\-\\s]{9,18}" title="נא להזין מספר טלפון תקין"/></label>
                    </div>
                    <div className="form-row">
                      <label>עיר מגורים <span>*</span><input name="city" value={form.city} onChange={update} placeholder="לדוגמה: חיפה, קריות..." required autoComplete="address-level2"/></label>
                      <label>איזה רכב ברשותך? <span>*</span><select name="vehicle" value={form.vehicle} onChange={update} required><option value="" disabled>בחירת סוג רכב</option><option>רכב פרטי</option><option>רכב מסחרי</option><option>טנדר</option><option>אחר</option></select></label>
                    </div>
                    <div className="form-row">
                      <label>ניסיון בחלוקה / משלוחים<select name="experience" value={form.experience} onChange={update}><option value="">בחירה (לא חובה)</option><option>ללא ניסיון</option><option>עד שנה</option><option>1–3 שנים</option><option>מעל 3 שנים</option></select></label>
                      <label>זמינות לעבודה<select name="availability" value={form.availability} onChange={update}><option value="">בחירה (לא חובה)</option><option>משרה מלאה</option><option>משרה חלקית</option><option>גמיש / בתיאום</option></select></label>
                    </div>
                    <label>משהו נוסף שתרצו לספר לנו? <textarea name="message" value={form.message} onChange={update} placeholder="אפשר להוסיף פרטים או לשאול שאלה..." rows="3" maxLength="1000"/></label>
                    <label className="consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update} required/><span>אני מאשר/ת ל-EasyPack ליצור איתי קשר בנוגע למועמדות שלי, בהתאם למטרת איסוף הפרטים. <b>*</b></span></label>
                    {error && <div className="form-error" role="alert">{error}</div>}
                    <button className="button button-primary submit-button" type="submit" disabled={status === 'sending'}>
                      {status === 'sending' ? 'שולחים...' : 'שליחת מועמדות'} <Icon name="send" size={17}/>
                    </button>
                    <p className="required-note">* שדות חובה</p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><Icon name="package" size={23}/></span><span className="brand-name">Easy<span>Pack</span></span></a>
          <p>מגיעים רחוק. מתחילים בדרך.</p>
          <span className="copyright">© {new Date().getFullYear()} EasyPack. כל הזכויות שמורות.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;