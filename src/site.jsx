import { useEffect, useState } from 'react';

const phone = '+917806909011';
const icons = {
  repair: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M8 10h8m-4-3v6"/></>,
  network: <><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.5 7 6.5 15.5m7-8.5 4 8.5M7.5 18h9"/></>,
  printer: <><path d="M7 8V3h10v5M6 18H4a2 2 0 0 1-2-2v-5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM18 11h.01"/></>,
  cctv: <><path d="m3 10 13-5 5 4-13 5zM7 14l2 5m6-7 2 4m-10 1h5"/><circle cx="18" cy="8" r="1"/></>,
  upgrade: <><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 8h8v8H8zM2 9v6m20-6v6M9 2h6m-6 20h6"/></>,
  amc: <><path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="m8.5 12 2.3 2.3 4.8-5"/></>,
  arrow: <path d="M5 12h14m-7-7 7 7-7 7"/>,
  phone: <><path d="M7 3h3l2 5-2 2a14 14 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z"/>
};
function Icon({ name, size=22 }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>; }
const services = [
  ['repair','01','Computer repair','Thoughtful diagnostics and reliable fixes to get your devices back in their stride.'],
  ['network','02','Network setup','Smooth, dependable Wi-Fi and wired networks, configured around your space.'],
  ['printer','03','Printer support','Setup and troubleshooting for printers, scanners and shared office devices.'],
  ['cctv','04','CCTV support','Practical help with CCTV installation, setup and everyday system issues.'],
  ['upgrade','05','SSD & RAM upgrades','Speed up a slow computer with the right storage and memory upgrade.'],
  ['amc','06','Office IT AMC','Ongoing maintenance and responsive support for a smoother working day.']
];

function Brand({ footer=false }) { return <a className={`brand ${footer?'brand-footer':''}`} href="#home" aria-label="GigaDriveTech home"><span className="brand-symbol">G<span>t</span><i>✦</i></span><span className="brand-name"><b>GigaDriveTech</b><small>COMPLETE IT SUPPORT &amp; SOLUTIONS</small></span></a>; }
function App() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [slide,setSlide]=useState(0);
  const [slidePaused,setSlidePaused]=useState(false);
  const slides=[
    {title:'Tech acting up?',accent:'Let’s fix that.',copy:'Friendly, reliable IT support for your computer, your office and all the tech in between.',proof:'Quick response. Real solutions.',detail:'On-site support available',kind:'photo',status:'TECH SUPPORT, READY'},
    {title:'Wi-Fi feeling slow?',accent:'Get connected.',copy:'We’ll set up a dependable network that keeps your home or office moving.',proof:'A stronger connection.',detail:'Network setup & support',kind:'network',status:'NETWORK SUPPORT'},
    {title:'Office IT worries?',accent:'Back to business.',copy:'Get practical help with devices, upgrades and ongoing office IT care.',proof:'Your tech, looked after.',detail:'Office IT support',kind:'office',status:'OFFICE IT CARE'}
  ];
  const changeSlide=(step)=>setSlide(current=>(current+step+slides.length)%slides.length);
  const openContactApp=(event)=>{
    event.preventDefault();
    const channel=event.nativeEvent.submitter?.value;
    const values=Object.fromEntries(new FormData(event.currentTarget).entries());
    const name=String(values.name).trim();
    const email=String(values.email).trim();
    const userPhone=String(values.phone).trim();
    const message=String(values.message).trim();
    const body=`Name: ${name}\nPhone: ${userPhone}\nEmail: ${email}\n\nSupport needed:\n${message}`;
    const url=channel==='whatsapp'
      ? `https://wa.me/${phone.replace('+','')}?text=${encodeURIComponent(`IT support enquiry\n${body}`)}`
      : `https://mail.google.com/mail/?view=cm&fs=1&to=gigadrivetech%40gmail.com&su=${encodeURIComponent(`IT support enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    const composeWindow=window.open(url,'_blank');
    if(composeWindow) composeWindow.opener=null;
    else window.location.assign(url);
  };
  useEffect(()=>{
    if(slidePaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer=window.setTimeout(()=>setSlide(current=>(current+1)%slides.length),5200);
    return ()=>window.clearTimeout(timer);
  },[slide,slidePaused,slides.length]);
  const activeSlide=slides[slide];
  return <>
    <div className="topbar"><a href={`tel:${phone}`}><Icon name="phone" size={13}/> +91 78069 09011</a><a href="mailto:gigadrivetech@gmail.com"><Icon name="mail" size={13}/> gigadrivetech@gmail.com</a><span className="topbar-note"><i/> ON-SITE IT SUPPORT &amp; QUICK RESPONSE</span></div>
    <header className="header" id="home"><div className="header-inner"><Brand/><button className={`menu-button ${menuOpen?'active':''}`} aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}><span/><span/></button><nav className={menuOpen?'nav open':'nav'}><a href="#home" onClick={()=>setMenuOpen(false)}>Home</a><a href="#categories" onClick={()=>setMenuOpen(false)}>Services</a><a href="#about" onClick={()=>setMenuOpen(false)}>About us</a><a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a><a className="nav-button" href={`tel:${phone}`}>Let’s talk <Icon name="arrow" size={16}/></a></nav></div></header>
    <main>
      <section className="hero"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="hero-grid"/>
        <div className="hero-inner"><div className="hero-content" onMouseEnter={()=>setSlidePaused(true)} onMouseLeave={()=>setSlidePaused(false)} onFocus={()=>setSlidePaused(true)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setSlidePaused(false);}}><div className="eyebrow"><span className="live-dot"/> YOUR LOCAL IT SUPPORT PARTNER</div><div className="slide-copy" key={slide}><h1>{activeSlide.title}<br/><span>{activeSlide.accent}</span></h1><p>{activeSlide.copy}</p></div><div className="hero-actions"><a className="button button-white" href={`tel:${phone}`}>Get support <Icon name="arrow" size={17}/></a><a className="link-button" href="#categories">See what we do <span>↓</span></a></div><div className="hero-proof"><div className="proof-icon"><Icon name="bolt" size={18}/></div><div className="proof-message"><b>{activeSlide.proof}</b><small>{activeSlide.detail}</small></div><div className="proof-divider"/><div className="proof-metric"><b>6</b><small>ways we help</small></div></div><div className="hero-slider-controls"><button onClick={()=>changeSlide(-1)} aria-label="Previous slide">←</button><div className="slider-progress">{slides.map((item,i)=><button key={item.kind} className={`slider-dot ${slide===i?'selected':''}`} onClick={()=>setSlide(i)} aria-label={`Go to slide ${i+1}`} aria-current={slide===i?'true':undefined}/>)}</div><button onClick={()=>changeSlide(1)} aria-label="Next slide">→</button><span className="slide-count">0{slide+1} / 0{slides.length}</span></div></div>
        <div key={activeSlide.kind} className={`hero-art template-${activeSlide.kind}`} onMouseEnter={()=>setSlidePaused(true)} onMouseLeave={()=>setSlidePaused(false)}><div className="hero-photo"/><div className="photo-fade"/><div className="art-status"><span className="live-dot"/> {activeSlide.status}</div>{activeSlide.kind==='photo'?<><div className="float-note note-top"><div className="note-icon"><Icon name="network" size={16}/></div><div><b>All systems go</b><small>Network connected</small></div><span className="note-check">✓</span></div><div className="float-note note-bottom"><div className="note-icon"><Icon name="repair" size={16}/></div><div><b>Device feeling faster</b><small>Upgrade complete</small></div><span className="note-signal">•••</span></div></>:activeSlide.kind==='network'?<div className="network-template"><div className="network-rings"><span/><span/><span/><span/><Icon name="network" size={54}/></div><div className="network-label label-router"><i/> ROUTER ONLINE <b>●</b></div><div className="network-label label-office"><i/> OFFICE WIFI <b>●</b></div><div className="network-label label-home"><i/> SECURE SIGNAL <b>●</b></div><div className="network-lines"/></div>:<div className="office-template"><div className="office-window"><div className="office-window-head"><span/><span/><span/><b>IT HEALTH</b></div><div className="office-window-main"><div className="office-ring"><Icon name="amc" size={38}/></div><div className="office-lines"><b>Everything in check</b><span/><span/><span/></div></div><div className="office-cards"><span><Icon name="repair" size={17}/> DEVICES <b>READY</b></span><span><Icon name="network" size={17}/> NETWORK <b>ONLINE</b></span></div></div><span className="office-orb orb-one"/><span className="office-orb orb-two"/></div>}<div className="art-caption"><span>GIGADRIVETECH / IT SUPPORT</span><span>DEPENDABLE BY DESIGN</span></div></div></div><div className="hero-ticker"><div><span>COMPUTER REPAIR</span><i>✳</i><span>NETWORK SETUP</span><i>✳</i><span>OFFICE IT SUPPORT</span><i>✳</i><span>PRINTERS &amp; CCTV</span><i>✳</i><span>SSD / RAM UPGRADES</span></div></div>
      </section>

      <section className="categories section" id="categories"><div className="center-heading"><div className="eyebrow eyebrow-dark"><span>01</span> EXPLORE OUR SUPPORT</div><h2>Support for every<br/><em>part of your setup.</em></h2></div><div className="category-grid">{services.map(([icon,num,title],i)=><a className={`category-tile category-${i+1}`} href="#services" key={num}><div className="category-art"><div className="category-orbit"/><span className="category-icon"><Icon name={icon} size={29}/></span><span className="category-index">0{i+1}</span></div><div className="category-label"><b>{title}</b><span>Explore support <Icon name="arrow" size={14}/></span></div></a>)}</div></section>

      <section className="services section" id="services"><div className="section-top"><div><div className="eyebrow eyebrow-dark"><span>01</span> WHAT WE DO</div><h2>All the tech help<br/>you <em>came for.</em></h2></div><div className="section-intro"><span className="intro-line"/><p>Less troubleshooting. More getting on with your day. Choose a service and let’s make it work.</p></div></div><div className="service-grid">{services.map(([icon,num,title,copy],i)=><article className={`service-card ${i===5?'card-featured':''}`} key={num}><div className="service-card-head"><span className="service-icon"><Icon name={icon}/></span><span className="service-num">/{num}</span></div><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Enquire about ${title}`} className="card-arrow"><Icon name="arrow" size={19}/></a><div className="card-sheen"/></article>)}</div><div className="services-foot"><span><i/> GOOD TECH SHOULD JUST WORK.</span><a href="#contact">Can’t see what you need? Ask us <span>↗</span></a></div></section>

      <section className="about" id="about"><div className="about-art"><div className="about-orbit orbit-1"/><div className="about-orbit orbit-2"/><div className="about-glow"/><div className="about-glyph">G<span>t</span><i>✦</i></div><div className="about-tag tag-one"><span>01</span> PEOPLE FIRST</div><div className="about-tag tag-two"><span>02</span> TECH MADE SIMPLE</div><div className="about-stamp"><span>HERE TO</span><b>HELP</b><span>YOU OUT</span></div></div><div className="about-copy"><div className="eyebrow eyebrow-dark"><span>02</span> A LITTLE ABOUT US</div><h2>Support that<br/>speaks <em>human.</em></h2><p>Meet Ganesan, a technical engineer who believes IT support should feel straightforward. No confusing jargon—just clear advice, useful fixes and a friendly hand when you need one.</p><div className="about-list"><div><span>✓</span><b>Clear, friendly communication</b></div><div><span>✓</span><b>Solutions to suit your setup</b></div><div><span>✓</span><b>On-site support available</b></div></div><a className="button button-dark" href="#contact">Meet your IT partner <Icon name="arrow" size={16}/></a></div></section>

      <section className="process section"><div className="process-title"><div className="eyebrow eyebrow-dark"><span>03</span> EASY FROM THE START</div><h2>Here’s how we<br/><em>get you sorted.</em></h2><p>Good IT support should feel simple. Here’s what happens when you get in touch.</p></div><div className="process-steps"><article><span className="process-no">01</span><div className="process-icon"><Icon name="phone" size={25}/></div><h3>Tell us what’s up</h3><p>Call or email and share what you need help with.</p></article><article><span className="process-no">02</span><div className="process-icon"><Icon name="network" size={25}/></div><h3>We find the fix</h3><p>Get a clear next step and support that fits your setup.</p></article><article><span className="process-no">03</span><div className="process-icon"><Icon name="bolt" size={25}/></div><h3>Back to business</h3><p>Get your technology working smoothly again.</p></article></div></section>

      <section className="contact section" id="contact"><div className="contact-panel"><div className="contact-decoration">✳</div><div className="contact-copy"><div className="eyebrow"><span>04</span> READY WHEN YOU ARE</div><h2>Let’s get your<br/><em>tech back on track.</em></h2><p>Tell us what’s happening. We’ll help you work out what comes next.</p><a className="button button-white" href={`tel:${phone}`}>Talk to Ganesan <Icon name="arrow" size={17}/></a><div className="contact-quick"><a href={`tel:${phone}`}><Icon name="phone" size={15}/> +91 78069 09011</a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=gigadrivetech%40gmail.com" target="_blank" rel="noreferrer"><Icon name="mail" size={15}/> gigadrivetech@gmail.com</a></div></div><form className="contact-form" onSubmit={openContactApp}><div className="form-title"><b>Send an enquiry</b><span>Choose WhatsApp or email.</span></div><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Name" required/></label><label>Phone number<input name="phone" autoComplete="tel" placeholder="+91" required/></label></div><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label><label>How can we help?<textarea name="message" rows="3" placeholder="Tell us a little about the issue..." required/></label><div className="form-actions"><button className="form-submit whatsapp-submit" name="channel" value="whatsapp" type="submit"><span className="send-mark">◉</span> Send via WhatsApp</button><button className="form-submit email-submit" name="channel" value="email" type="submit"><Icon name="mail" size={16}/> Send via email</button></div><small className="form-note">Your message opens ready to send in the app you choose.</small></form></div></section>
    </main>
    <footer className="footer"><div className="footer-main"><Brand footer/><p>Complete IT support &amp; solutions.<br/>Good tech, with a human touch.</p><div className="footer-nav"><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div><a className="footer-call" href={`tel:${phone}`}>+91 78069 09011 <Icon name="arrow" size={15}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GigaDriveTech. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a><span>BUILT AROUND BETTER SUPPORT.</span></div></footer>
  </>;
}
export default App;
