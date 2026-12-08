/* eslint-disable @next/next/no-img-element -- pre-generated WebP responsive assets for static hosting */
import type { ReactNode } from "react";
import { responsiveImages } from "../config/responsive-images";
import { getHomeStructuredData } from "../config/structured-data";
import { property, photos, photoPath, nav, facts, facilities, surroundings, faqs, directionsUrl, whatsappUrl, money, type Photograph } from "../config/property";

const iconPaths: Record<string, ReactNode> = {
  laundry:<><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M7 6h2m3 0h1"/></>, door:<><path d="M4 21h16M6 21V3h12v18M14 12h1"/></>,
  arrow:<><path d="M5 19 19 5M7 5h12v12"/></>, down:<><path d="M12 4v16m-6-6 6 6 6-6"/></>, pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  bed:<><path d="M3 18v3m18-3v3M3 18V9m18 9v-5a3 3 0 0 0-3-3H9v8M3 18h18M3 10h6"/><rect x="4" y="5" width="5" height="5" rx="1"/></>,
  snow:<><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/></>,
  bath:<><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3Zm2 0V5a2 2 0 0 1 4 0v1M7 20l-1 2m11-2 1 2"/></>,
  kitchen:<><path d="M4 11h16l-1 8H5l-1-8Zm-2 0h20M8 8h8M12 8V5M7 5l-2-2m12 2 2-2"/></>,
  wifi:<><path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/></>,
  tv:<><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/></>,
  parking:<><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h5a3 3 0 0 1 0 6H9"/></>,
  users:<><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-18a3 3 0 0 1 0 6m2 5a5 5 0 0 1 3 4v3"/></>,
  message:<><path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L3 20l1.8-5A8 8 0 1 1 20 11Z"/></>,
  phone:<><path d="m7 3 3 5-2 2c2 4 4 6 8 8l2-2 4 3c-1 3-3 4-6 3C8 19 3 13 2 6l5-3Z"/></>,
  calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m5 5 2 2 4-4"/></>,
  menu:<><path d="M3 7h18M3 12h18M3 17h18"/></>, close:<><path d="m5 5 14 14M19 5 5 19"/></>, left:<><path d="m14 5-7 7 7 7"/></>, right:<><path d="m10 5 7 7-7 7"/></>, expand:<><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></>, up:<><path d="M12 20V4m-6 6 6-6 6 6"/></>,
};
function Icon({name,size=22}:{name:string;size?:number}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name] || iconPaths.arrow}</svg>}
function Photo({photo,hero=false,sizes="(max-width: 760px) 100vw, 50vw"}:{photo:Photograph;hero?:boolean;sizes?:string}) {
  return <img src={photoPath(photo)} srcSet={responsiveImages[photo.id] || `${photoPath(photo,true)} 640w, ${photoPath(photo)} ${photo.width}w`} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} loading={hero?"eager":"lazy"} fetchPriority={hero?"high":"auto"} decoding="async"/>;
}
function ExternalBooking({className="button button-outline",children="Book on Booking.com"}:{className?:string;children?:ReactNode}) {
  return <a href={property.bookingComUrl} target="_blank" rel="noopener noreferrer" className={className} aria-label={`${typeof children==="string"?children:"Book on Booking.com"} (opens in a new tab)`}>{children}<Icon name="arrow" size={17}/></a>;
}
function SectionLabel({number,children}:{number:string;children:ReactNode}) {return <div className="section-label"><span>{number}</span><span className="label-line"/>{children}</div>}
function Brand({footer=false}:{footer?:boolean}) {return <a href="#home" className={`brand-lockup ${footer?"brand-footer":""}`} ><img src="/sk-property/logo.webp" srcSet="/sk-property/logo-128.webp 128w" sizes="64px" alt="" width="64" height="64"/><span><strong>SK Short Stays</strong><small>COLOMBO · SRI LANKA</small></span></a>}
function Header(){return <header className="masthead" id="site-header"><div className="header-shell"><Brand/><nav className="primary-nav" aria-label="Main navigation">{nav.map(([name,id])=><a key={id} href={`#${id}`} data-nav={id}>{name}</a>)}</nav><a className="button button-dark header-cta" href="#booking-enquiry">Plan your stay<Icon name="arrow" size={17}/></a><button type="button" className="menu-toggle" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded="false"><span className="menu-open-icon"><Icon name="menu"/></span><span className="menu-close-icon"><Icon name="close"/></span></button></div><nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden data-lenis-prevent><span className="mobile-menu-label">EXPLORE SK SHORT STAYS</span>{nav.map(([name,id])=><a key={id} href={`#${id}`} data-nav={id}>{name}<Icon name="arrow" size={18}/></a>)}<a href="#booking-enquiry" className="mobile-enquiry">Plan your stay<Icon name="arrow" size={18}/></a><ExternalBooking className="mobile-booking-link"/></nav><div className="nav-progress" aria-hidden="true"/></header>}
function Hero() {
  return (
    <section className="film-hero shell" id="home" aria-labelledby="hero-title">
      <div className="film-stage">
        <div className="film-copy">
          <div className="film-brand"><span aria-hidden="true" />SK SHORT STAYS <span className="film-brand-divider" aria-hidden="true">/</span> COLOMBO 06</div>
          <h1 id="hero-title">Your private<br className="film-break" /> holiday home.<br/><em>In Colombo.</em></h1>
          <p className="film-description">A furnished two-bedroom holiday home in Wellawatte. Make 107 m² of private living space your own, with a private kitchen and flexible guest arrangements by prior agreement.</p>
          <div className="film-rate"><span>DIRECT STAYS FROM</span><strong>LKR {money(property.rate)} <small>/ day</small></strong></div>
          <div className="film-actions">
            <a href="#booking-enquiry" className="button film-primary">Enquire directly<Icon name="arrow" size={19}/></a>
            <ExternalBooking className="button film-secondary">Book on Booking.com</ExternalBooking>
          </div>
          <p className="film-terms">Direct rate subject to host confirmation.</p>
        </div>
        <figure className="film-visual">
          <div className="film-photo"><Photo photo={photos[0]} hero sizes="(max-width: 900px) 100vw, 56vw"/></div>
          <figcaption className="film-image-label"><span>01 / THE RESIDENCE</span><strong>The living room</strong></figcaption>
        </figure>
      </div>
      <div className="film-caption"><div><b>4 Canal Lane · Wellawatte</b><p>{photos[0].caption}</p></div><a href="#the-stay" className="text-link">Explore the residence <Icon name="down" size={19}/></a></div>
      <div className="quick-facts">{facts.map(([value,label],index)=><div key={label}><Icon name={(["expand","users","bed","bath"] as const)[index] ?? "door"} size={20}/><strong>{value}</strong><span>{label}</span></div>)}<div className="quick-address"><Icon name="pin" size={24}/><span><b>4 Canal Lane</b><br/>Ground floor · Wellawatte</span></div></div>
    </section>
  );
}

function Residence(){
  return (
    <section id="the-stay" className="residence residence-story shell section-space" aria-labelledby="residence-title">
      <figure className="residence-figure">
        <div className="residence-photo-frame">
          <Photo photo={photos[5]} sizes="(max-width: 900px) 100vw, 48vw"/>
          <div className="residence-photo-tag" aria-hidden="true"><span>01 / INSIDE THE HOME</span><strong>Room to unwind.</strong></div>
        </div>
        <figcaption><b>CONNECTED LIVING &amp; DINING</b><span>{photos[5].caption}</span></figcaption>
      </figure>
      <div className="residence-copy">
        <SectionLabel number="01">THE RESIDENCE · WELLAWATTE</SectionLabel>
        <h2 id="residence-title">A place of your own.<br/><em>In Wellawatte.</em></h2>
        <p className="residence-lede">A furnished two-bedroom holiday home for short stays, with the privacy of an entire residence.</p>
        <p>At 4 Canal Lane, Colombo 06, SK Short Stays offers 107 m² of ground-floor living space for families, couples, business visitors and small groups. Traditional wooden furniture, tiled floors and a private entrance give the home its residential character.</p>
        <p>Prepare meals in your private kitchen, relax on the sofa or enjoy time together in the dining area. Two separate bedrooms provide space to settle into your own routine, with air conditioning in the main bedroom. Additional guest arrangements and intimate gatherings can be discussed with the host.</p>
        <div className="residence-actions"><a href="#gallery" className="button button-dark">Explore the rooms <Icon name="arrow" size={18}/></a><a href="#facilities" className="text-link">View facilities <Icon name="down" size={17}/></a></div>
      </div>
      <div className="residence-note">
        <div className="residence-sleep-heading"><span className="eyebrow">SLEEPING ARRANGEMENTS</span><h3>Rest, your way.</h3><p>Guest arrangements by prior agreement.</p></div>
        <div className="residence-rooms">
          <div className="room-summary"><Icon name="bed" size={25}/><div><strong>Main bedroom</strong><p>Double bed · Air conditioning</p></div></div>
          <div className="room-summary"><Icon name="bed" size={25}/><div><strong>Second bedroom</strong><p>Single bed</p></div></div>
          <div className="room-summary"><Icon name="users" size={25}/><div><strong>Additional arrangements</strong><p>Floor mattress by prior request</p></div></div>
        </div>
        <small>Sleeping arrangements, overnight guests and additional visitors are subject to host confirmation.</small>
      </div>
    </section>
  );
}
function Gallery() {
  const order = [0, 2, 3, 4, 6, 1, 5];
  const labels = ["SHARED LIVING", "MAIN BEDROOM", "SECOND BEDROOM", "DINING", "SELF-CATERING", "LIVING DETAILS", "CONNECTED SPACES"];
  return (
    <section id="gallery" className="gallery-section section-space gallery-editorial" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="section-head gallery-heading">
          <div><SectionLabel number="02">THE INTERIOR COLLECTION</SectionLabel><h2 id="gallery-title">Explore the rooms.<br/><em>Picture your stay.</em></h2></div>
          <div className="gallery-heading-copy"><span className="eyebrow">07 PHOTOGRAPHS / ONE PRIVATE HOME</span><p>From the timber-furnished living room to two separate bedrooms and a private kitchen, take a closer look at your holiday home in Wellawatte.</p><span className="gallery-view-hint"><Icon name="expand" size={16}/> Select any photograph to view it in full.</span></div>
        </div>
        <div className="gallery-grid">
          {order.map((idx, i) => {
            const p = photos[idx];
            return <figure key={p.id} className={`gallery-item gallery-${i}`}>
              <button className="gallery-open" type="button" data-photo-index={idx} data-src={photoPath(p)} data-alt={p.alt} data-title={p.title} data-caption={p.caption} aria-label={`${labels[i]} — Expand photograph: ${p.title}`}>
                <Photo photo={p} sizes={i < 2 ? "(max-width: 760px) 100vw, 55vw" : "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 40vw"}/>
                <span className="gallery-image-label" aria-hidden="true">{labels[i]}</span>
                <span className="expand-icon"><Icon name="expand" size={20}/></span>
              </button>
              <figcaption><span className="photo-no" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><div><h3>{p.title}</h3><p>{p.caption}</p></div></figcaption>
            </figure>;
          })}
        </div>
        <div className="gallery-endnote"><span>THE ENTIRE RESIDENCE · 107 m² · COLOMBO 06</span><a className="text-link" href="#facilities">Explore the facilities <Icon name="down" size={17}/></a></div>
      </div>
      <dialog id="gallery-dialog" className="gallery-dialog gallery-cinema" aria-labelledby="lightbox-title" data-lenis-prevent="true">
        <div className="lightbox-top"><div className="lightbox-brand"><span>SK SHORT STAYS / INTERIOR COLLECTION</span><span id="lightbox-count" aria-live="polite"/></div><button type="button" data-gallery-close aria-label="Close gallery"><Icon name="close" size={26}/></button></div>
        <div className="lightbox-body"><button type="button" data-gallery-prev aria-label="Previous photograph"><Icon name="left" size={28}/></button><div className="lightbox-image-wrap"><img id="lightbox-image" alt="" width="1152" height="864"/></div><button type="button" data-gallery-next aria-label="Next photograph"><Icon name="right" size={28}/></button></div>
        <div className="lightbox-caption"><div><h2 id="lightbox-title"/><p id="lightbox-caption"/></div><p className="lightbox-hint">Use arrow keys or swipe to explore.</p></div><p id="lightbox-status" role="status" className="lightbox-status"/>
      </dialog>
    </section>
  );
}
function Facilities(){return (
  <section className="facilities shell section-space facilities-editorial" id="facilities" aria-labelledby="facilities-title">
    <div className="section-head">
      <div><SectionLabel number="03">EVERYDAY COMFORTS</SectionLabel><h2 id="facilities-title">Settle in.<br/><em>Live at your own pace.</em></h2></div>
      <p>Cook, dine, unwind and enjoy the privacy of a furnished holiday home in Wellawatte. Here is what the property lists for your stay.</p>
    </div>
    <div className="facilities-experience">
      <div className="facilities-main">
        <div className="facilities-subhead"><span className="eyebrow">01 / INSIDE THE HOME</span><h3>Everything for everyday living.</h3></div>
        <div className="facilities-grid">{facilities.map(([icon,title,description])=><article key={title}><span className="facility-symbol"><Icon name={icon} size={26}/></span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </div>
      <aside className="arrival-panel" aria-label="Arrival and departure information">
        <div className="arrival-intro"><Icon name="calendar" size={30}/><span className="eyebrow">02 / PLAN YOUR ARRIVAL</span><h3>Make yourself <em>at home.</em></h3></div>
        <div><span className="eyebrow">CHECK-IN</span><strong>{property.checkIn}</strong><span>Let the host know your expected arrival time in advance.</span></div>
        <div><span className="eyebrow">CHECK-OUT</span><strong>{property.checkOut}</strong><span>Confirm your departure arrangements with the host.</span></div>
        <a href="#booking-enquiry" className="button button-light">Plan your stay <Icon name="arrow" size={18}/></a>
      </aside>
    </div>
    <div className="house-rules-editorial">
      <div className="house-rules-heading"><span className="eyebrow">03 / BEFORE YOU ARRIVE</span><h3>Know before you go.</h3><p>A few practical details for a comfortable stay.</p></div>
      <div className="stay-notices">
        <article><Icon name="wifi" size={24}/><h4>Internet access</h4><p>The published facilities state that internet access is unavailable. Ask the host about current connectivity.</p></article>
        <article><Icon name="parking" size={24}/><h4>Parking arrangements</h4><p>No private car parking. The host describes indoor motorbike parking; confirm access in advance. Street parking may be available but is not guaranteed.</p></article>
        <article><Icon name="users" size={24}/><h4>Children and sleeping arrangements</h4><p>Children of all ages are welcome. A floor mattress is available by prior request; cots and conventional extra beds are not listed as available.</p></article>
      </div>
      <div className="house-rule-band"><div><span className="eyebrow">HOUSE RULES</span><strong>Respect the home.</strong></div><div className="house-rule-tags">{["No smoking","No pets","No parties involving alcohol"].map(rule=><span key={rule}><Icon name="close" size={17}/>{rule}</span>)}</div></div>
      <details className="facility-terms"><summary>Additional reservation information <Icon name="down" size={18}/></summary><div><p>Booking.com lists children aged eight and older at adult pricing and no minimum check-in age. Cancellation and prepayment terms vary by selected reservation option. For Booking.com reservations, follow the platform’s published house rules.</p><p>For direct enquiries, small birthday celebrations and family gatherings require prior host approval. Confirm guest numbers, event arrangements, child pricing, arrival arrangements, cancellation and prepayment terms with the host. For online reservations, refer to the conditions shown on Booking.com.</p><p>Host language: English.</p></div></details>
      <p className="fine-print">Private celebrations by prior arrangement. Direct-stay guest numbers and house rules are confirmed with the host; online reservations follow the Booking.com listing.</p>
    </div>
  </section>
);}
function Location(){return (
  <section id="location" className="location-section location-editorial" aria-labelledby="location-title">
    <div className="shell location-grid">
      <div className="location-copy">
        <SectionLabel number="04">THE NEIGHBOURHOOD</SectionLabel>
        <h2 id="location-title">Stay in Wellawatte.<br/><em>Explore Colombo.</em></h2>
        <p>A residential base in Colombo 06, close to bus stops, supermarkets, restaurants and hospitals. Enjoy the flexibility of exploring the city and returning to your own private home.</p>
        <div className="location-address-panel">
          <span className="eyebrow">YOUR COLOMBO ADDRESS</span>
          <address><Icon name="pin" size={24}/><div><b>SK Short Stays</b><br/>4 Canal Lane, Ground Floor<br/>Wellawatte, Colombo 06, 00600<br/>Sri Lanka</div></address>
          <a className="button button-light" href={directionsUrl} target="_blank" rel="noopener noreferrer">Find the address on Maps<Icon name="arrow" size={18}/></a>
          <small>Confirm the exact entrance with the host.</small>
        </div>
        <a className="location-guide-link" href="#nearby">Explore nearby places <Icon name="down" size={17}/></a>
      </div>
      <figure className="location-visual">
        <div className="location-photo-frame"><Photo photo={photos[4]}/><div className="location-tag"><span>YOUR CITY BASE</span><strong>06</strong><span>WELLAWATTE</span></div></div>
        <figcaption className="location-caption"><b>INSIDE THE RESIDENCE</b><span>The dining area — a private space to return to after exploring Colombo.</span></figcaption>
      </figure>
    </div>
  </section>
)}
function Nearby(){return (
  <section id="nearby" className="nearby shell section-space nearby-editorial" aria-labelledby="nearby-title">
    <div className="section-head"><div><SectionLabel number="04 / LOCAL GUIDE">AROUND THE RESIDENCE</SectionLabel><h2 id="nearby-title">Wellawatte and<br/><em>beyond.</em></h2></div><p>From a meal nearby to a day exploring Colombo, use this neighbourhood guide to plan your stay. All distances are approximate and come from the published property listing.</p></div>
    <div className="nearby-highlights">{[["150 m","The Chettinad Restaurant","DINING"],["1.2 km","Wellawatte Beach","COAST"],["1.3 km","Wellawatta railway station","TRANSPORT"],["2.2 km","Dehiwala Zoo","DAYS OUT"]].map(([distance,name,label])=><div key={name}><div className="nearby-highlight-label"><span>{label}</span><Icon name="pin" size={19}/></div><strong>{distance}</strong><span>{name}</span></div>)}</div>
    <div className="nearby-guide-heading"><div><span className="eyebrow">YOUR LOCAL GUIDE</span><h3>Find your next stop.</h3></div><p>Expand a category to see the listed places and distances.</p></div>
    <div className="nearby-details">{surroundings.map((group,i)=><details key={group.title}><summary><span className="nearby-category-index">{String(i+1).padStart(2,"0")}</span><span className="nearby-category-title">{group.title}</span><span className="nearby-category-count">{group.places.length} places</span><span className="nearby-toggle" aria-hidden="true">+</span></summary><ul>{group.places.map(([name,distance])=><li key={name}><span>{name}</span><b>{distance}</b></li>)}</ul></details>)}</div>
    <p className="fine-print">Distances are estimates from the Booking.com property surroundings list. Actual walking or driving routes, travel times and venue availability may vary.</p>
  </section>
)}
function Reservations(){return <section id="booking-enquiry" className="reservations shell section-space reservation-editorial" aria-labelledby="reservation-title"><div className="section-head"><div><SectionLabel number="05">YOUR NEXT STAY</SectionLabel><h2 id="reservation-title">Choose how<br/><em>to stay.</em></h2></div><p>Speak directly with the host, or reserve through Booking.com. Two independent options, one residence.</p></div><div className="reservation-grid"><article className="direct-channel"><div className="channel-heading"><div><span className="eyebrow">01 / DIRECT ENQUIRY</span><h3>Enquire directly.</h3></div><Icon name="message" size={32}/></div><div className="channel-price">LKR {money(property.rate)} <small>/ day, subject to confirmation</small></div><form id="enquiry-form" data-rate={property.rate} data-standard-guests={property.standardGuestOptions} data-mattress-from={property.mattressRequestFrom} data-whatsapp={property.whatsapp} noValidate><div className="form-grid"><label>Check-in<input name="checkIn" type="date" required/></label><label>Check-out<input name="checkOut" type="date" required/></label><label className="form-wide">Number of guests<select name="guests" defaultValue="2">{Array.from({length:property.standardGuestOptions},(_,i)=>i+1).map(count=><option key={count} value={count}>{count} {count===1?"guest":"guests"}</option>)}<option value="more">More than 10 guests</option></select></label><label id="larger-group" className="form-wide" hidden style={{display:"none"}}>Exact number of guests<input name="largerGroup" type="number" min={property.standardGuestOptions+1} step={1} inputMode="numeric" disabled/></label><label className="form-wide"><span>Special requests <span className="optional">(optional)</span></span><textarea name="message" maxLength={500} rows={2} placeholder="Additional guests, celebrations or sleeping arrangements..."/></label><label className="mattress-request form-wide" hidden><input type="checkbox" name="mattress"/> Request a floor mattress</label></div><div className="estimate" aria-live="polite"><div><strong>Estimated accommodation</strong><span id="estimate-nights">Select your travel dates</span></div><b id="estimate-price">—</b></div><p id="booking-error" className="booking-error" role="alert" hidden/><button className="button button-dark submit-button" type="submit" disabled><Icon name="message"/>Enquire on WhatsApp<Icon name="arrow" size={17}/></button><p className="fine-print">Base estimate only. Guest numbers, additional charges and celebrations require host approval. No payment or reservation is made here.</p></form><div className="direct-fallback"><a className="text-link" href={`tel:${property.phone}`}><Icon name="phone" size={17}/> Call {property.phoneLabel}</a><a className="text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp <Icon name="arrow" size={15}/></a></div></article><article className="external-channel"><div className="channel-heading"><div><span className="eyebrow">02 / ONLINE RESERVATION</span><h3>Book on Booking.com.</h3></div><Icon name="calendar" size={32}/></div><p>Prefer to use an online travel platform? Visit the official property listing for current rates, availability and reservation conditions.</p><div className="platform-list"><div><Icon name="calendar"/>Choose available dates</div><div><Icon name="users"/>Review guest arrangements</div><div><Icon name="arrow"/>Continue on Booking.com</div></div><figure className="platform-photo"><div className="platform-photo-frame"><Photo photo={photos[1]}/></div><figcaption>{photos[1].title}</figcaption></figure><ExternalBooking className="button button-light platform-button"/><p className="fine-print">Opens in a new tab. Booking.com handles its own availability, guest limits, house rules, rates, payment and cancellation terms. These may differ from direct enquiries.</p></article></div></section>}
function FAQ(){
  const groups = [
    { title: "The home & arrival", items: faqs.slice(0, 7), offset: 0 },
    { title: "Guests & reservations", items: faqs.slice(7), offset: 7 },
  ];
  return <section id="faq" className="faq-section section-space faq-editorial" aria-labelledby="faq-title">
    <div className="shell faq-grid">
      <div className="faq-editorial-head">
        <div><SectionLabel number="06">GOOD TO KNOW</SectionLabel><h2 id="faq-title">Before you arrive.<br/><em>Know your stay.</em></h2></div>
        <div className="faq-editorial-intro"><p>Find practical answers about the residence, guest arrangements and booking your stay in Wellawatte, Colombo 06.</p><a href={whatsappUrl} className="text-link" target="_blank" rel="noopener noreferrer">Ask the host on WhatsApp<Icon name="arrow" size={18}/></a></div>
      </div>
      <div className="faq-editorial-columns">
        {groups.map(({title,items,offset},groupIndex)=><div className="faq-editorial-group" key={title}>
          <div className="faq-group-heading"><span>{String(groupIndex+1).padStart(2,"0")} / QUESTIONS</span><h3>{title}</h3></div>
          <div className="faq-list">{items.map(([q,a],i)=><details key={q}><summary><span className="faq-index" aria-hidden="true">{String(offset+i+1).padStart(2,"0")}</span><span className="faq-question">{q}</span><span className="faq-plus" aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
        </div>)}
      </div>
    </div>
  </section>
}
function Footer(){
  return <footer id="contact" className="footer footer-editorial" aria-labelledby="footer-title">
    <div className="shell">
      <div className="footer-lead">
        <div><span className="eyebrow">07 / YOUR COLOMBO ADDRESS</span><h2 id="footer-title">Make yourself<br/><em>at home.</em></h2></div>
        <div className="footer-invitation"><p>Your own furnished holiday home in Wellawatte. Speak directly with your host or reserve through Booking.com.</p><div className="footer-actions"><a className="button button-light" href="#booking-enquiry">Enquire directly<Icon name="arrow" size={18}/></a><ExternalBooking className="button button-outline-light"/></div></div>
      </div>
      <div className="footer-columns">
        <div className="footer-brand-column"><Brand footer/><p>A private 107 m², two-bedroom holiday home in Colombo 06, Sri Lanka. Space to live, dine and relax at your own pace.</p><a className="footer-address-link" href={directionsUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={17}/>4 Canal Lane, Wellawatte<Icon name="arrow" size={15}/></a></div>
        <nav aria-label="Footer navigation"><h3>Explore</h3>{nav.filter(([,id])=>id!=="contact").map(([name,id])=><a key={id} href={`#${id}`}>{name}</a>)}<a href="#nearby">Nearby places</a><a href="#faq">Before you arrive</a></nav>
        <div><h3>Reservations</h3><a href={`tel:${property.phone}`}><Icon name="phone" size={16}/>{property.phoneLabel}</a><a href={`tel:${property.secondaryPhone}`}><Icon name="phone" size={16}/>{property.secondaryLabel}</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="message" size={16}/>WhatsApp enquiry<Icon name="arrow" size={14}/></a><ExternalBooking className="footer-link">Booking.com</ExternalBooking></div>
        <div><h3>Find us</h3><address>4 Canal Lane, Ground Floor<br/>Wellawatte, Colombo 06<br/>00600, Sri Lanka</address><a href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions<Icon name="arrow" size={15}/></a><span className="footer-domain">skshortstays.lk</span></div>
      </div>
      <details id="privacy" className="privacy"><summary>Privacy policy</summary><p>This site provides property information and prepares WhatsApp enquiries containing dates, guest count and optional requests. The information is not submitted to a website booking database. If you continue to WhatsApp or Booking.com, that separate service handles your data under its own terms. Hosting providers may process technical information to deliver the site. Do not include payment-card details or unnecessary sensitive information. Contact the host for privacy questions. No on-site payments or automatic reservations are processed.</p></details>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} SK Short Stays. All rights reserved.</span><a href="#home">Back to top <Icon name="up" size={17}/></a></div>
      <div className="footer-credit"><span>Designed &amp; developed by</span><span className="footer-credit-names"><a href="https://www.linkedin.com/in/ashandth-uthayashankar-8b174224b/" target="_blank" rel="noopener noreferrer">Ashandth Uthayashankar</a><span>and</span><a href="https://www.linkedin.com/in/logendra-piratheep-94568a303/" target="_blank" rel="noopener noreferrer">Piratheep Logendra</a></span></div>
    </div>
  </footer>
}
export default function Home(){const data=getHomeStructuredData();return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/><Header/><main id="main-content"><Hero/><Residence/><Gallery/><Facilities/><Location/><Nearby/><Reservations/><FAQ/></main><Footer/><aside className="mobile-stay" aria-label="Quick enquiry"><div><small>DIRECT RATE FROM</small><b>LKR {money(property.rate)} / day</b></div><a className="button button-dark" href="#booking-enquiry">Plan your stay<Icon name="arrow" size={17}/></a></aside></>}
