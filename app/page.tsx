"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, Clock3, MapPin, Menu, MessageCircle, Phone, ShoppingBag, Sparkles, X } from "lucide-react";

const drinks = ["Lamugin", "Pito", "Palm Wine (Nsa Fufuo)", "Asaana", "Sobolo (Bissap)", "Solom"];
const snacks = ["Plantain chips", "Adaakwa", "Adunle", "Peppered gizzards", "Chips", "Nkatie cake"];
const phone = "233555132497";
const productPhotos: Record<string,{src:string;credit:string;license:string;source:string}> = {
"Lamugin":{src:"https://upload.wikimedia.org/wikipedia/commons/2/2a/Lamugin.jpg",credit:"Kwameghana",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Lamugin.jpg"},
"Pito":{src:"https://upload.wikimedia.org/wikipedia/commons/0/04/Pito_in_served_in_calabash_2.jpg",credit:"Mwintirew",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Pito_in_served_in_calabash_2.jpg"},
"Palm Wine (Nsa Fufuo)":{src:"https://upload.wikimedia.org/wikipedia/commons/d/d9/Palm_Wine_drink.jpg",credit:"Esthee2010",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Palm_Wine_drink.jpg"},
"Asaana":{src:"https://upload.wikimedia.org/wikipedia/commons/e/e5/Local_Pot_from_which_a_local_drink_%28Asaana%29_is_served_in_Accra%2C_Ghana.jpg",credit:"Uprising Man",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Local_Pot_from_which_a_local_drink_(Asaana)_is_served_in_Accra,_Ghana.jpg"},
"Sobolo (Bissap)":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/A_bottle_of_Sobolo.png",credit:"Umuhiera",license:"CC0 1.0",source:"https://commons.wikimedia.org/wiki/File:A_bottle_of_Sobolo.png"},
"Solom":{src:"https://onlinelibrary.wiley.com/cms/asset/772b8d82-9654-4f96-9c97-ed90a0d73751/fsn32045-fig-0002-m.jpg",credit:"Kortei et al. (2021)",license:"CC BY 4.0",source:"https://doi.org/10.1002/fsn3.2045"},
"Plantain chips":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Plantain_Chips_Ghana.jpg",credit:"Afimaame",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Plantain_Chips_Ghana.jpg"},
"Peppered gizzards":{src:"https://upload.wikimedia.org/wikipedia/commons/3/36/Chicken_Gizzard.jpg",credit:"secretlondon123",license:"CC BY-SA 2.0",source:"https://commons.wikimedia.org/wiki/File:Chicken_Gizzard.jpg"},
"Nkatie cake":{src:"https://upload.wikimedia.org/wikipedia/commons/3/3c/Nkati_Cake.jpg",credit:"Jwale2",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Nkati_Cake.jpg"},

"Adaakwa":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Zowey.jpg",credit:"Jwale2",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Zowey.jpg"},
"Adunle":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nigerian_snack.jpg",credit:"1qfoodplatter",license:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Nigerian_snack.jpg"},
"Chips":{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Pastries_%28chips%29.jpg",credit:"KISUMAR123",license:"CC0 1.0",source:"https://commons.wikimedia.org/wiki/File:Pastries_(chips).jpg"}
};


export default function Home() {
  const [cart, setCart] = useState<{name:string;qty:number}[]>([]);
  const [delivery, setDelivery] = useState("Pickup / collection");
  const [note, setNote] = useState("");
  const [occasion, setOccasion] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventItems, setEventItems] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Drinks");
  const [sent, setSent] = useState(false);

  const add = (name:string) => setCart(old => {
    const found = old.find(x => x.name === name);
    return found ? old.map(x => x.name === name ? {...x,qty:x.qty+1} : x) : [...old,{name,qty:1}];
  });
  const change = (name:string, qty:number) => setCart(old => qty < 1 ? old.filter(x=>x.name!==name) : old.map(x=>x.name===name?{...x,qty}:x));
  const message = useMemo(() => {
    const lines = cart.map(x => `• ${x.name} — quantity: ${x.qty}`).join("\n");
    return `Hello Pat Cole's! I'd like to make an order.\n\n${lines || "Please help me with your menu."}\n\nOrder type: ${delivery}\nAdditional details: ${note || "None"}\n\nPlease confirm availability, sizes and prices. Thank you.`;
  }, [cart,delivery,note]);
  const items = activeTab === "Drinks" ? drinks : snacks;

  return <main>
    <div className="topline"><span>Fresh • Tasty • Authentic</span><span className="top-location"><MapPin size={13}/> Sebrepor, Afienya Road</span></div>
    <header className="header">
      <a className="brand" href="#home" aria-label="Pat Cole's home"><span className="brand-mark">PC</span><span><b>PAT COLE'S</b><small>LOCAL BAR & SNACKS</small></span></a>
      <nav className={mobileOpen ? "nav open" : "nav"}>
        <a href="#menu" onClick={()=>setMobileOpen(false)}>Our Menu</a><a href="#story" onClick={()=>setMobileOpen(false)}>Our Story</a><a href="#occasions" onClick={()=>setMobileOpen(false)}>For Occasions</a><a href="#contact" onClick={()=>setMobileOpen(false)}>Contact</a>
      </nav>
      <a className="header-order" href="#order"><ShoppingBag size={16}/> Order with us</a>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span/> A TASTE OF HOME, MADE WITH CARE</div>
        <h1>Traditional taste.<br/><em>Made with love.</em></h1>
        <p>Enjoy the familiar goodness of Ghanaian local drinks and snacks, freshly prepared with care for everyday moments and special gatherings.</p>
        <div className="hero-actions"><a className="btn-primary" href="#menu">Explore our menu <ArrowRight size={17}/></a><a className="btn-text" href="#occasions">Planning an event?</a></div>
        <div className="hero-note"><span className="note-icon"><Sparkles size={16}/></span><span><b>Freshly prepared</b><small>Traditional favourites, made by us.</small></span></div>
      </div>
      <div className="hero-photo-grid" aria-label="Photographs of Ghanaian local drinks">
        <img src={productPhotos["Sobolo (Bissap)"].src} alt="Deep-red Ghanaian sobolo drink" fetchPriority="high"/>
        <img src={productPhotos["Pito"].src} alt="Pito served in a traditional calabash"/>
        <img src={productPhotos["Lamugin"].src} alt="Ghanaian lamugin drink"/>
        <span>LOCAL GOODNESS<br/><small>FRESH • LOCAL • AUTHENTIC</small></span>
      </div>
    </section>

    <section className="trust-strip"><div><span>01</span><b>Made with care</b><small>Prepared by our family</small></div><div><span>02</span><b>Local favourites</b><small>Ghanaian drinks & snacks</small></div><div><span>03</span><b>Made for sharing</b><small>Everyday orders & events</small></div></section>

    <section className="menu-section section" id="menu">
      <div className="section-head"><div><div className="eyebrow">GOOD THINGS, THE LOCAL WAY</div><h2>Explore our <em>menu.</em></h2><p>Find your favourites. Ask us about available sizes and prices.</p></div><a className="under-link" href="#order">Make an order <ArrowRight size={16}/></a></div>
      <div className="tabs"><button className={activeTab==="Drinks"?"selected":""} onClick={()=>setActiveTab("Drinks")}>Traditional drinks <span>06</span></button><button className={activeTab==="Snacks"?"selected":""} onClick={()=>setActiveTab("Snacks")}>Snacks & bites <span>06</span></button></div>
      <div className="product-grid">{items.map((item,i)=>{const photo=productPhotos[item];return <article className="product" key={item}><div className="product-photo">{photo?<img src={photo.src} alt={item+" — reference photograph"} loading="lazy"/>:<div className="photo-pending"><span>PHOTO</span><b>{item}</b><small>Verified photo coming soon</small></div>}<span className="product-number">0{i+1}</span><span className="product-category">{activeTab==="Drinks"?"LOCAL DRINK":"LOCAL SNACK"}</span></div><div className="product-info"><div><h3>{item}</h3><p>Freshly prepared • Price on request</p></div><button className="add-btn" onClick={()=>add(item)} aria-label={"Add "+item+" to order"}>+</button></div></article>})}</div>
      <details className="photo-credits"><summary>Photo credits & image sources</summary><div className="photo-credits-content"><b>PHOTO CREDITS & SOURCES</b><p>These are real photographs shared by contributors. They show examples of traditional product types, not Pat Cole’s own prepared batches. Photos are used subject to the licences on their source pages.</p>{Object.entries(productPhotos).map(([name,photo])=><a key={name} href={photo.source} target="_blank" rel="noreferrer">{name} — {photo.credit} ({photo.license})</a>)}<p>Gizzard reference photo: Chicken gizzard suya by secretlondon123, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noreferrer">CC BY-SA 2.0</a>. Nkatie cake photo by Jwale2, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Adunle reference photo: Nigerian Kokoro by 1qfoodplatter, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. These are reference photographs, not Pat Cole’s own prepared batches.</p></div></details>
    </section>

    <section className="story-section" id="story"><div className="story-photo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Palm_Wine_seller_in_Ghana.jpg" alt="Palm wine being sold in Ghana" loading="lazy"/><span>ROOTED IN GHANAIAN TRADITION</span></div><div className="story-copy"><div className="eyebrow">A FAMILY TOUCH</div><h2>Good food brings<br/><em>people together.</em></h2><p>At Pat Cole's, we celebrate the drinks and snacks that make sharing moments special. Everything is prepared with care, rooted in the flavours we know and love.</p><p>Whether you're stopping by for a local favourite or planning refreshments for a gathering, we're happy to help.</p><a className="under-link" href="#contact">Come say hello <ArrowRight size={16}/></a></div></section>

    <section className="occasion-section section" id="occasions"><div className="occasion-copy"><div className="eyebrow">FOR YOUR SPECIAL MOMENTS</div><h2>Make room for<br/><em>good company.</em></h2><p>Let us help with traditional drinks and snacks for your next gathering. Tell us what you're planning and we'll discuss the details with you.</p><a className="btn-light" href="#order">Ask about catering <ArrowRight size={17}/></a></div><div className="occasion-list"><div><span>01</span> Engagements & weddings <ArrowRight/></div><div><span>02</span> Birthdays & celebrations <ArrowRight/></div><div><span>03</span> Outdooring & family events <ArrowRight/></div><div><span>04</span> Funerals & fun fairs <ArrowRight/></div></div></section>

    <section className="order-section section" id="order"><div className="section-head"><div><div className="eyebrow">LET'S GET YOUR ORDER STARTED</div><h2>Order the <em>good stuff.</em></h2><p>Add what you'd like and send your request to us on WhatsApp.</p></div><div className="order-bubble"><MessageCircle/> We’ll confirm prices & availability</div></div>
      <div className="order-layout"><div className="order-builder"><div className="builder-title"><b>YOUR SELECTION</b><span>{cart.reduce((n,x)=>n+x.qty,0)} items</span></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={26}/><b>Your order is waiting</b><span>Add drinks or snacks from the menu above.</span><a href="#menu">Browse menu <ArrowRight size={14}/></a></div>:cart.map(x=><div className="cart-line" key={x.name}><span>{x.name}</span><div><button onClick={()=>change(x.name,x.qty-1)} aria-label="Decrease quantity">−</button><b>{x.qty}</b><button onClick={()=>change(x.name,x.qty+1)} aria-label="Increase quantity">+</button></div></div>)}
      <label className="field-label">How would you like to receive it?</label><div className="choice-row"><button className={delivery==="Pickup / collection"?"chosen":""} onClick={()=>setDelivery("Pickup / collection")}>Pickup / collection</button><button className={delivery==="Delivery"?"chosen":""} onClick={()=>setDelivery("Delivery")}>Delivery</button></div>
      <label className="field-label" htmlFor="order-note">Location or other details</label><textarea id="order-note" value={note} onChange={e=>setNote(e.target.value)} placeholder="Your location, preferred size, date or any other details..."/>
      <a className={cart.length?"whatsapp-btn":"whatsapp-btn disabled"} href={cart.length?`https://wa.me/${phone}?text=${encodeURIComponent(message)}`:"#menu"} target="_blank" rel="noreferrer" onClick={()=>setSent(cart.length>0)}><MessageCircle size={18}/> Send order on WhatsApp <ArrowRight size={17}/></a><small className="payment-note">Cash and Mobile Money accepted. Payment details will be confirmed when your order is discussed.</small>
      {sent&&<p className="sent-note"><Check size={14}/> WhatsApp should open with your order details ready to send.</p>}</div>
      <aside className="order-aside"><span className="aside-kicker">NEED SOMETHING FOR AN EVENT?</span><h3>Let's plan<br/>something special.</h3><p>Tell us about your occasion, date and guest numbers. We'll get back to you with availability and a quotation.</p><label className="field-label" htmlFor="occasion">What are you planning?</label><select id="occasion" value={occasion} onChange={e=>setOccasion(e.target.value)}><option value="">Choose an occasion</option><option>Engagement / Wedding</option><option>Birthday</option><option>Outdooring</option><option>Funeral</option><option>Fun fair</option><option>Other</option></select><label className="field-label" htmlFor="event-date">Event date</label><input id="event-date" type="date" value={eventDate} onChange={e=>setEventDate(e.target.value)}/><label className="field-label" htmlFor="event-location">Event location</label><input id="event-location" value={eventLocation} onChange={e=>setEventLocation(e.target.value)} placeholder="Where will the event take place?"/><label className="field-label" htmlFor="guest-count">Estimated number of guests</label><input id="guest-count" type="number" min="1" value={guestCount} onChange={e=>setGuestCount(e.target.value)} placeholder="e.g. 100"/><label className="field-label" htmlFor="event-items">Drinks, snacks or other details</label><textarea id="event-items" value={eventItems} onChange={e=>setEventItems(e.target.value)} placeholder="What would you like us to prepare? Include quantities if known."/><a className="aside-link" href={`https://wa.me/${phone}?text=${encodeURIComponent(`Hello Pat Cole's! I'd like to enquire about catering.\\n\\nOccasion: ${occasion || "Not specified"}\\nEvent date: ${eventDate || "Not specified"}\\nLocation: ${eventLocation || "Not specified"}\\nEstimated guests: ${guestCount || "Not specified"}\\nDrinks/snacks and details: ${eventItems || "Please advise"}\\n\\nPlease let me know availability and how we can get a quotation. Thank you.`)}`} target="_blank" rel="noreferrer">Send catering enquiry <ArrowRight size={16}/></a></aside></div>
    </section>

    <footer id="contact"><div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark">PC</span><span><b>PAT COLE'S</b><small>LOCAL BAR & SNACKS</small></span></a><p>Fresh • Tasty • Authentic<br/>Traditional food, local taste.</p></div><div><b className="footer-title">FIND US</b><p><MapPin size={15}/> Sebrepor on the Afienya Road</p><p><Clock3 size={15}/> Contact us for availability</p></div><div><b className="footer-title">GET IN TOUCH</b><a href="tel:+233555132497"><Phone size={15}/> 055 513 2497</a><a href="tel:+233203132591"><Phone size={15}/> 020 313 2591</a><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp us</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Pat Cole's Local Bar & Snacks</span><span>Made with care in Ghana <span className="heart">♥</span></span></div></footer>
  </main>;
}