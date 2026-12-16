import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, ChevronDown, MapPin, Menu, Phone, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

const properties = [
  { id: "01", title: "Contemporary Family Residence", location: "Lekki Phase 1, Lagos", type: "For Sale", price: "Price on request", beds: "5 bedrooms", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" },
  { id: "02", title: "Grade A Office Accommodation", location: "Victoria Island, Lagos", type: "For Rent", price: "Price on request", beds: "Commercial", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { id: "03", title: "Premium Residential Development", location: "Maitama, Abuja", type: "For Sale", price: "Price on request", beds: "4 bedrooms", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85" }
];

const services = [
  ["Property Valuation", "Independent, professionally grounded valuation advice for a wide range of property and asset purposes."],
  ["Real Estate Agency", "Support with the sale, letting, acquisition and marketing of residential and commercial property."],
  ["Property Consultancy", "Practical property advice to help owners, occupiers and investors make informed decisions."],
  ["Property & Asset Advisory", "A considered approach to property decisions, portfolio opportunities and asset performance."]
];

function Brand() {
  return <Link href="/" className="brand" aria-label="Ogo Ozegbe and Company home">
    <span className="brand-mark">OO<span>&</span></span>
    <span className="brand-name">OGO OZEGEBE <small>& COMPANY</small></span>
  </Link>;
}

function Header() {
  return <header className="header">
    <div className="topline"><div className="container topline-inner"><span>ESTATE SURVEYORS · VALUERS · PROPERTY CONSULTANTS</span><span>Established 1993 <i>•</i> Lagos · Abuja · Port Harcourt</span></div></div>
    <div className="container nav-wrap"><Brand /><nav className="nav"><a href="#about">About</a><a href="#services">Our expertise</a><a href="#properties">Properties</a><a href="#insights">Insights</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="#contact">Speak to our team <ArrowUpRight size={15}/></a><a className="mobile-menu" href="#contact" aria-label="Go to contact"><Menu/></a></div>
  </header>;
}

export default function Home() {
  return <main>
    <Header />
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="container hero-content">
        <div className="eyebrow light"><span/> TRUSTED PROPERTY ADVISORS SINCE 1993</div>
        <h1>Real estate expertise.<br/><em>Built on trust.</em></h1>
        <p>Independent property valuation, real estate agency and consultancy services grounded in experience, integrity and professional insight.</p>
        <div className="hero-actions"><a className="btn btn-gold" href="#services">Explore our expertise <ArrowRight size={17}/></a><a className="text-link light-link" href="#contact">Talk to our team <ArrowUpRight size={16}/></a></div>
        <div className="hero-note"><span className="hero-rule"/> <span>OVER THREE DECADES OF PROPERTY EXPERIENCE</span></div>
      </div>
      <div className="hero-index"><span>01</span> / 04</div>
    </section>

    <section className="trust-strip"><div className="container trust-grid"><div><strong>1993</strong><span>Established</span></div><div><strong>03</strong><span>Office locations</span></div><div><strong>01</strong><span>Commitment to integrity</span></div><div className="trust-message">Professional insight for<br/>confident property decisions.</div></div></section>

    <section className="intro section" id="about"><div className="container intro-grid"><div className="section-kicker">01 / WHO WE ARE</div><div className="intro-copy"><p className="overline">A LEGACY OF PROFESSIONAL SERVICE</p><h2>Property decisions deserve <em>experience.</em></h2><p className="lead">Ogo Ozegbe & Company is a Nigerian firm of Estate Surveyors and Valuers established in 1993, providing property valuation, real estate agency and consultancy services.</p><p>We bring a considered, professional approach to property matters—helping individuals, businesses and institutions navigate the real estate landscape with greater clarity.</p><a className="under-link" href="#contact">Get to know our firm <ArrowUpRight size={16}/></a></div><div className="intro-photo"><img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85" alt="Modern commercial architecture"/><div className="photo-caption">A PROFESSIONAL PERSPECTIVE ON PROPERTY</div></div></div></section>

    <section className="services section" id="services"><div className="container"><div className="section-head"><div><p className="overline">02 / OUR EXPERTISE</p><h2>Clarity across the<br/><em>property lifecycle.</em></h2></div><p>Professional services designed around the real needs of property owners, occupiers, investors and institutions.</p></div><div className="service-grid">{services.map((s,i)=><article className="service-card" key={s[0]}><span className="service-no">0{i+1}</span><div className="service-icon">{i===0?<Building2/>:i===1?<TrendingUp/>:i===2?<Sparkles/>:<ShieldCheck/>}</div><h3>{s[0]}</h3><p>{s[1]}</p><a href="#contact" aria-label={`Enquire about ${s[0]}`}><ArrowUpRight/></a></article>)}</div></div></section>

    <section className="properties section" id="properties"><div className="container"><div className="section-head"><div><p className="overline">03 / PROPERTY OPPORTUNITIES</p><h2>Find the right <em>property.</em></h2></div><p>Explore selected residential and commercial opportunities. Contact our team for current availability and further details.</p></div><div className="property-grid">{properties.map(p=><article className="property-card" key={p.id}><div className="property-image"><img src={p.image} alt={p.title}/><span className="property-type">{p.type}</span><span className="property-arrow"><ArrowUpRight/></span></div><div className="property-info"><span className="property-location"><MapPin size={13}/>{p.location}</span><h3>{p.title}</h3><div className="property-meta"><span>{p.beds}</span><strong>{p.price}</strong></div></div></article>)}</div><p className="demo-note">Illustrative demo listings and images. Availability, property details and prices must be confirmed by the company before publication.</p><div className="center"><a className="btn btn-outline" href="#contact">Enquire about a property <ArrowRight size={16}/></a></div></div></section>

    <section className="statement"><div className="container statement-inner"><p className="overline">A PROFESSIONAL STANDARD</p><h2>Trust is not a tagline.<br/><em>It is the way we work.</em></h2><p>From the first conversation to the final recommendation, our focus is on professional care, clear communication and sound property judgement.</p><a className="text-link light-link" href="#contact">Start a conversation <ArrowUpRight size={16}/></a></div></section>

    <section className="locations section"><div className="container"><div className="section-head"><div><p className="overline">04 / OUR PRESENCE</p><h2>Local knowledge.<br/><em>Wider perspective.</em></h2></div><p>Connect with our team across three key Nigerian business centres.</p></div><div className="location-grid"><article><span>01 / HEAD OFFICE</span><h3>Lagos</h3><p>70D Allen Avenue,<br/>Ikeja, Lagos State.</p><a href="https://www.google.com/maps/search/?api=1&query=70D+Allen+Avenue+Ikeja+Lagos" target="_blank" rel="noreferrer">View location <ArrowUpRight size={15}/></a></article><article><span>02 / BRANCH OFFICE</span><h3>Abuja</h3><p>Wuse II,<br/>Abuja, FCT.</p><a href="https://www.google.com/maps/search/?api=1&query=Wuse+II+Abuja" target="_blank" rel="noreferrer">View location <ArrowUpRight size={15}/></a></article><article><span>03 / BRANCH OFFICE</span><h3>Port Harcourt</h3><p>Port Harcourt,<br/>Rivers State.</p><a href="https://www.google.com/maps/search/?api=1&query=Port+Harcourt+Rivers+State" target="_blank" rel="noreferrer">View location <ArrowUpRight size={15}/></a></article></div></div></section>

    <section className="insights section" id="insights"><div className="container insight-inner"><div><p className="overline">05 / KNOWLEDGE & PERSPECTIVE</p><h2>Better informed.<br/><em>Better positioned.</em></h2></div><div><p>Property markets evolve. Sound decisions begin with reliable information and experienced professional guidance.</p><a className="under-link" href="#contact">Speak with our consultants <ArrowUpRight size={16}/></a></div></div></section>

    <section className="contact section" id="contact"><div className="container contact-grid"><div><p className="overline">06 / LET'S TALK PROPERTY</p><h2>Start with a<br/><em>conversation.</em></h2><p className="contact-lead">Whether you require a valuation, property advice or agency support, our team is ready to hear from you.</p><div className="contact-detail"><Phone size={17}/><div><span>CALL OUR TEAM</span><a href="tel:+2348036863670">+234 803 686 3670</a><a href="tel:+23414974517">+234 1 497 4517</a></div></div><a className="btn btn-gold" href="https://wa.me/2348036863670" target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={16}/></a></div><form className="enquiry-form" action="mailto:info@ogoozegbe.com" method="post" encType="text/plain"><div className="form-heading"><span>ENQUIRY FORM</span><small>We will be pleased to assist.</small></div><label>Full name<input name="name" placeholder="Your full name" required/></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label><label>What can we help you with?<select name="enquiry"><option>Property valuation</option><option>Property for sale</option><option>Property for rent</option><option>Real estate consultancy</option><option>Other enquiry</option></select></label><label>Message<textarea name="message" rows={4} placeholder="Tell us a little about your enquiry"/></label><button className="btn btn-dark" type="submit">Send enquiry <ArrowRight size={16}/></button><small className="form-disclaimer">Demo form: email routing must be configured with the company's confirmed email before launch.</small></form></div></section>

    <footer className="footer"><div className="container footer-top"><Brand/><p>Professional property insight.<br/>A legacy of trust since 1993.</p><a href="#top">Back to top ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Ogo Ozegbe & Company. All rights reserved.</span><span>Estate Surveyors & Valuers · Nigeria</span></div></footer>
  </main>;
}
