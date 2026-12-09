import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Box, Check, ChevronDown, CircleHelp, Factory, Layers3, Menu, Minus, Plus, Printer, Quote, ShoppingBag, Sparkles, X, Zap } from 'lucide-react';
import './styles.css';

const products = [
  { id: 1, name: 'Dragón articulado', category: 'Figuras', price: 18500, tag: 'Más elegido', image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=900&q=85', desc: 'Una pieza flexible llena de personalidad.' },
  { id: 2, name: 'Maceta geométrica', category: 'Decoración', price: 12900, tag: 'Diseño', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85', desc: 'Diseño contemporáneo para tus espacios.' },
  { id: 3, name: 'Soporte modular', category: 'Hogar', price: 9800, tag: 'Funcional', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85', desc: 'Orden y practicidad, pieza por pieza.' },
  { id: 4, name: 'Llavero personalizado', category: 'Personalizados', price: 6500, tag: 'A tu manera', image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85', desc: 'Tu nombre, logo o idea en formato 3D.' },
  { id: 5, name: 'Figura coleccionable', category: 'Figuras', price: 22000, tag: 'Edición especial', image: 'https://images.unsplash.com/photo-1631556097152-c39479bbff08?auto=format&fit=crop&w=900&q=85', desc: 'Un objeto único para tu colección.' },
  { id: 6, name: 'Organizador de escritorio', category: 'Hogar', price: 14500, tag: 'Minimal', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85', desc: 'Cada cosa en su lugar, con diseño.' },
];
const money = n => '$' + n.toLocaleString('es-AR');

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', type: 'Impresión 3D', details: '' });
  const shown = useMemo(() => filter === 'Todos' ? products : products.filter(p => p.category === filter), [filter]);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const add = p => setCart(old => old.some(i => i.id === p.id) ? old.map(i => i.id === p.id ? {...i, qty:i.qty+1} : i) : [...old, {...p, qty:1}]);
  const changeQty = (id, delta) => setCart(old => old.map(i => i.id === id ? {...i, qty:i.qty+delta} : i).filter(i => i.qty > 0));
  const submit = e => { e.preventDefault(); const subject = encodeURIComponent('Consulta FUSION3D: ' + form.type); const body = encodeURIComponent('Nombre: ' + form.name + '\nEmail: ' + form.email + '\nTipo de proyecto: ' + form.type + '\n\nDetalles: ' + form.details); window.location.href = 'mailto:hola@fusion3d.com.ar?subject=' + subject + '&body=' + body; setFormSent(true); };
  const whatsapp = 'https://wa.me/5491100000000?text=' + encodeURIComponent('Hola FUSION3D, quiero consultar por un proyecto.');
  return <>
    <div className="topline"><span>DISEÑO · TECNOLOGÍA · FABRICACIÓN</span><span>DEL CONCEPTO A LA PIEZA FINAL <ArrowUpRight size={13}/></span></div>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="FUSION3D inicio"><img className="brand-logo" src="/logo-fusion3d.png" alt="FUSION3D — Impresión 3D, diseño y producción" /></a>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav nav-open':'nav'}>
        <a href="#servicios" onClick={()=>setMenuOpen(false)}>Servicios</a><a href="#tienda" onClick={()=>setMenuOpen(false)}>Tienda</a><a href="#proceso" onClick={()=>setMenuOpen(false)}>Cómo trabajamos</a><a href="#nosotros" onClick={()=>setMenuOpen(false)}>Nosotros</a>
        <a className="nav-cta" href="#contacto" onClick={()=>setMenuOpen(false)}>Hablemos <ArrowUpRight size={15}/></a>
      </nav>
      <button className="cart-button" onClick={()=>setCartOpen(true)} aria-label="Abrir carrito"><ShoppingBag size={18}/><span>Carrito</span><b>{count}</b></button>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-grid"></div>
        <div className="hero-copy"><div className="eyebrow"><span className="live-dot"></span> FABRICACIÓN ADITIVA · ARGENTINA</div>
          <h1>Las ideas no<br/>tienen <em>límites.</em></h1>
          <p className="hero-lead">Diseñamos, prototipamos y fabricamos en 3D. Desde una pieza única hasta una producción completa, hacemos que lo que imaginás se vuelva real.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#contacto">Empezá tu proyecto <ArrowUpRight size={17}/></a><a className="text-link" href="#tienda">Explorar productos <ArrowDownRight size={17}/></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>F</span><span>3D</span><span>+</span></div><div><strong>De la idea al objeto</strong><small>Soluciones para personas y empresas</small></div></div>
        </div>
        <div className="hero-visual"><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1631556097152-c39479bbff08?auto=format&fit=crop&w=1200&q=90" alt="Impresora 3D fabricando una pieza"/><div className="image-shade"></div><div className="visual-label"><span>01 / 03</span><b>CREAMOS LO<br/>QUE IMAGINÁS.</b></div></div><div className="floating-card"><span className="floating-icon"><Printer size={19}/></span><div><b>Precisión en cada capa</b><small>Calidad desde el primer prototipo</small></div><ArrowUpRight size={16}/></div><div className="hero-stamp">F<br/><small>3D</small></div></div>
        <div className="hero-bottom"><span>01 — INNOVACIÓN A TU MEDIDA</span><a href="#servicios">DESCUBRÍ LO QUE PODEMOS HACER <ArrowDownRight size={14}/></a></div>
      </section>

      <section className="ticker"><div className="ticker-track">{Array.from({length:4}).map((_,i)=><span key={i}>IMAGINAR <b>✳</b> DISEÑAR <b>✳</b> PROTOTIPAR <b>✳</b> FABRICAR <b>✳</b></span>)}</div></section>

      <section className="section services" id="servicios"><div className="section-head"><div><div className="eyebrow dark-eyebrow">01 / LO QUE HACEMOS</div><h2>Una idea. Muchas<br/><em>posibilidades.</em></h2></div><p>Combinamos tecnología, diseño y experiencia para resolver desafíos reales. Nos adaptamos a la escala y necesidad de cada proyecto.</p></div>
        <div className="service-grid">
          <article className="service-card service-feature"><div className="service-number">01</div><div className="service-icon"><Factory size={25}/></div><div><h3>Producción<br/>para empresas</h3><p>Fabricación de piezas funcionales, repuestos y series cortas o grandes. Escalá sin depender de matricería.</p><a href="#contacto">Conocé el servicio <ArrowUpRight size={15}/></a></div><div className="service-ghost">F3D</div></article>
          <article className="service-card"><div className="service-number">02</div><div className="service-icon"><Layers3 size={25}/></div><h3>Prototipado<br/>y desarrollo</h3><p>Validá tus ideas, probá formas y ajustá diseños antes de producir.</p><a href="#contacto">Conocé el servicio <ArrowUpRight size={15}/></a></article>
          <article className="service-card"><div className="service-number">03</div><div className="service-icon"><Sparkles size={25}/></div><h3>Diseño y<br/>personalización</h3><p>Del modelado desde cero a la adaptación de un archivo para imprimir.</p><a href="#contacto">Conocé el servicio <ArrowUpRight size={15}/></a></article>
          <article className="service-card"><div className="service-number">04</div><div className="service-icon"><Zap size={25}/></div><h3>Merchandising<br/>y objetos únicos</h3><p>Productos con identidad para marcas, eventos, regalos y espacios.</p><a href="#contacto">Conocé el servicio <ArrowUpRight size={15}/></a></article>
        </div>
      </section>

      <section className="split-band" id="nosotros"><div className="split-photo"><img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1100&q=85" alt="Trabajo técnico y fabricación"/><div className="photo-caption">TECNOLOGÍA CON PROPÓSITO <span>— FUSION3D</span></div></div><div className="split-copy"><div className="eyebrow"><span className="live-dot"></span> 02 / NUESTRA FILOSOFÍA</div><h2>No imprimimos<br/>por imprimir.<br/><em>Resolvemos.</em></h2><p>Creemos que la impresión 3D es mucho más que una tecnología: es una herramienta para crear soluciones, optimizar procesos y convertir ideas en objetos que funcionan.</p><div className="values"><div><b>01</b><span><strong>Escuchamos</strong><small>Entendemos el desafío antes de proponer.</small></span></div><div><b>02</b><span><strong>Desarrollamos</strong><small>Diseñamos la mejor solución para cada caso.</small></span></div><div><b>03</b><span><strong>Materializamos</strong><small>Fabricamos con foco en calidad y detalle.</small></span></div></div><a className="btn btn-outline" href="#proceso">Conocé nuestro proceso <ArrowUpRight size={16}/></a></div></section>

      <section className="section shop" id="tienda"><div className="section-head"><div><div className="eyebrow dark-eyebrow">03 / OBJETOS CON PERSONALIDAD</div><h2>Diseñados para<br/><em>vivir con vos.</em></h2></div><div className="shop-intro"><p>Explorá nuestra selección de objetos funcionales, figuras y accesorios. ¿Tenés otra idea? También la hacemos.</p><a className="text-link dark-link" href="#contacto">Crear algo personalizado <ArrowUpRight size={16}/></a></div></div>
        <div className="filter-row">{['Todos','Figuras','Decoración','Hogar','Personalizados'].map(f=><button key={f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}<span className="result-count">{shown.length} PRODUCTOS</span></div>
        <div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1631556097152-c39479bbff08?auto=format&fit=crop&w=900&q=80'}}/><span className="product-tag">{p.tag}</span><button className="quick-add" onClick={()=>add(p)} aria-label={'Agregar '+p.name}><Plus size={20}/></button></div><div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.desc}</p></div><strong>{money(p.price)}</strong></div></article>)}</div>
        <div className="shop-note"><span><CircleHelp size={18}/></span><p><b>¿Buscás algo que no está en el catálogo?</b> Diseñamos y fabricamos productos a pedido. Contanos qué tenés en mente.</p><a href="#contacto">Hacer un pedido <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="process" id="proceso"><div className="process-top"><div><div className="eyebrow"><span className="live-dot"></span> 04 / EL PROCESO</div><h2>De la primera charla<br/>a tenerlo en <em>tus manos.</em></h2></div><p>Un proceso claro, colaborativo y pensado para que cada etapa sume valor a tu proyecto.</p></div><div className="steps"><div className="step"><span>01</span><div className="step-icon"><Quote/></div><h3>Nos contás</h3><p>Compartinos tu idea, necesidad o archivo. Todo empieza con una conversación.</p></div><div className="step"><span>02</span><div className="step-icon"><Layers3/></div><h3>Lo diseñamos</h3><p>Evaluamos materiales, medidas y tecnología. Te acercamos una propuesta.</p></div><div className="step"><span>03</span><div className="step-icon"><Printer/></div><h3>Lo fabricamos</h3><p>Producimos, revisamos terminaciones y cuidamos cada detalle.</p></div><div className="step"><span>04</span><div className="step-icon"><Check/></div><h3>Lo recibís</h3><p>Tu idea se convierte en una pieza real, lista para usar o compartir.</p></div></div></section>

      <section className="contact" id="contacto"><div className="contact-left"><div className="eyebrow"><span className="live-dot"></span> 05 / HAGAMOS ALGO REAL</div><h2>Tu próxima idea<br/>empieza <em>acá.</em></h2><p>Contanos qué necesitás. Ya sea una pieza, un producto o un proyecto industrial, estamos para ayudarte a encontrar la mejor solución.</p><div className="contact-details"><div><small>ESCRIBINOS</small><a href="mailto:hola@fusion3d.com.ar">hola@fusion3d.com.ar <ArrowUpRight size={14}/></a></div><div><small>SEGUINOS</small><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a></div></div></div>
        <div className="contact-form-wrap">{formSent ? <div className="success"><div className="success-icon"><Check size={28}/></div><h3>¡Gracias por escribirnos!</h3><p>Se abrió tu aplicación de correo con los datos del proyecto. Si no se abrió, escribinos a hola@fusion3d.com.ar.</p><button className="btn btn-outline" onClick={()=>setFormSent(false)}>Enviar otra consulta</button></div> : <form className="contact-form" onSubmit={submit}><div className="form-heading"><span>CONTANOS TU PROYECTO</span><b>Hablemos<span>.</span></b></div><label>Tu nombre<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="¿Cómo te llamás?"/></label><label>Correo electrónico<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="nombre@correo.com"/></label><label>¿Qué necesitás?<div className="select-wrap"><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Impresión 3D</option><option>Diseño y modelado</option><option>Producción para empresas</option><option>Producto personalizado</option><option>Otro proyecto</option></select><ChevronDown size={16}/></div></label><label>Contanos un poco más<textarea required rows="3" value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Medidas, cantidades, idea, plazos..."/></label><button className="btn btn-primary submit-btn" type="submit">Enviar consulta <ArrowUpRight size={17}/></button><small className="form-privacy">Al enviar, aceptás que nos contactemos para conversar sobre tu proyecto.</small></form>}</div>
      </section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#inicio" aria-label="FUSION3D inicio"><img className="brand-logo" src="/logo-fusion3d.png" alt="FUSION3D" /></a><p>Diseño, tecnología y fabricación.<br/>Hacemos que las ideas sucedan.</p><a className="back-top" href="#inicio">VOLVER ARRIBA <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© 2026 FUSION3D. TODOS LOS DERECHOS RESERVADOS.</span><span>HECHO PARA CREAR SIN LÍMITES.</span></div></footer>

    {cartOpen && <div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><small>FUSION3D</small><h3>Tu carrito <span>({count})</span></h3></div><button onClick={()=>setCartOpen(false)} aria-label="Cerrar carrito"><X/></button></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={34}/><h4>Tu carrito está vacío</h4><p>Descubrí objetos diseñados para vos.</p><button className="btn btn-primary" onClick={()=>setCartOpen(false)}>Explorar tienda <ArrowRight size={16}/></button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.id}><img src={i.image} alt=""/><div className="cart-item-info"><b>{i.name}</b><strong>{money(i.price)}</strong><div className="qty"><button onClick={()=>changeQty(i.id,-1)}><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>changeQty(i.id,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><a className="btn btn-primary checkout" href={'https://wa.me/5491100000000?text='+encodeURIComponent('Hola FUSION3D, quiero consultar por este pedido: '+cart.map(i=>`${i.qty}x ${i.name}`).join(', ')+'. Total estimado: '+money(total))} target="_blank" rel="noreferrer">Consultar pedido por WhatsApp <ArrowUpRight size={16}/></a><small className="cart-disclaimer">Los precios son ilustrativos. Confirmaremos disponibilidad y valor final.</small></>}</aside></div>}
    <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">WA</a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
