(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const m of i.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&r(m)}).observe(document,{childList:!0,subtree:!0});function a(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(t){if(t.ep)return;t.ep=!0;const i=a(t);fetch(t.href,i)}})();const W=[{id:"prod-ls30",name:"Lu Shyoung LS-30",category:"Power Sprayers",price:28500,stock:12,image:"/images/power_sprayer.png",specs:{"Flow Rate":"30 L/min","Working Pressure":"20-45 kgf/cm²","Required Power":"2.0-3.0 HP",Revolution:"800-1200 rpm","Plunger Diameter":"30 mm"},description:"The Lu Shyoung LS-30 is a high-performance horizontal triple plunger pump designed for heavy-duty spraying applications. Featuring anti-corrosive stainless steel plungers and an iron pump body, it offers high durability, consistent pressure, and is ideal for large orchards, crop protection, and industrial cleaning.",badge:"Best Seller"},{id:"prod-ls22n",name:"Lu Shyoung LS-22N",category:"Power Sprayers",price:21500,stock:15,image:"/images/power_sprayer.png",specs:{"Flow Rate":"22 L/min","Working Pressure":"15-35 kgf/cm²","Required Power":"1.5-2.0 HP",Revolution:"800-1000 rpm","Plunger Diameter":"22 mm"},description:"Compact and highly efficient, the LS-22N is perfect for small to medium farms. It provides excellent pressure control with low power consumption. Made with precision ceramic-coated plungers to withstand abrasive agrochemicals.",badge:""},{id:"prod-ls26a1",name:"Lu Shyoung LS-26A1",category:"Power Sprayers",price:24800,stock:8,image:"/images/power_sprayer.png",specs:{"Flow Rate":"26 L/min","Working Pressure":"15-40 kgf/cm²","Required Power":"2.0 HP",Revolution:"800-1100 rpm","Pressure Control":"Automatic Relief Valve"},description:"The LS-26A1 features an automatic pressure relief system that safety-bypasses flow when the spray gun is closed, preventing motor burnout and hose damage. Perfect for solo operations.",badge:"New Arrival"},{id:"prod-ls36a1",name:"Lu Shyoung LS-36A1",category:"Power Sprayers",price:34200,stock:5,image:"/images/power_sprayer.png",specs:{"Flow Rate":"36 L/min","Working Pressure":"20-50 kgf/cm²","Required Power":"3.0-4.0 HP",Revolution:"800-1200 rpm","Plunger Material":"Chrome Plated Stainless"},description:"Commercial grade power sprayer designed to run multiple spray guns simultaneously. Ideal for high canopy trees, extensive vineyards, and large agricultural fields.",badge:""},{id:"prod-ls523",name:"Lu Shyoung LS-523",category:"Power Sprayers",price:44500,stock:4,image:"/images/power_sprayer.png",specs:{"Flow Rate":"45 L/min","Working Pressure":"20-50 kgf/cm²","Required Power":"5.0-6.0 HP",Revolution:"900-1100 rpm",Weight:"16.5 kg"},description:"High capacity, premium power sprayer featuring an integrated pressure control cylinder. Designed for high volume spraying, chemical dispersion, and dust suppression.",badge:"Premium"},{id:"prod-ls533f",name:"Lu Shyoung LS-533F",category:"Power Sprayers",price:56e3,stock:3,image:"/images/power_sprayer.png",specs:{"Flow Rate":"50 L/min","Working Pressure":"20-60 kgf/cm²","Required Power":"5.5-7.5 HP","Base Mount":"Heavy steel frame","Drive System":"Double Belt pulley"},description:"The flagship power sprayer model. The LS-533F is engineered for extreme agricultural environments, delivering up to 50 L/min at 60 kgf/cm². Highly recommended for commercial farm contractors.",badge:"Top Spec"},{id:"prod-ls93745",name:"Lu Shyoung LS-937-45",category:"Knapsack Sprayers",price:14500,stock:20,image:"/images/knapsack_sprayer.png",specs:{"Engine Type":"2-Stroke Petrol Engine","Tank Capacity":"20 Liters","Fuel Tank":"0.6 Liters","Pump Output":"8 L/min","Pressure Range":"15-25 kgf/cm²"},description:"The LS-937-45 motorized knapsack sprayer provides back-portable mobility with a robust 2-stroke petrol engine. Features ergonomic padded shoulder straps, low vibration mounts, and an adjustable spray nozzle for uniform leaf coverage.",badge:"Popular"},{id:"prod-ls927",name:"Lu Shyoung LS-927",category:"Knapsack Sprayers",price:17200,stock:14,image:"/images/knapsack_sprayer.png",specs:{"Engine Type":"4-Stroke Low Emission","Tank Capacity":"25 Liters","Fuel Type":"Unleaded Petrol (Separate oil)","Pump Output":"8.5 L/min","Dry Weight":"9.8 kg"},description:"Upgraded 4-stroke engine knapsack sprayer offering quiet operation, low emissions, and no fuel-oil mixing. The large 25-liter chemical tank allows longer operation times with comfortable posture pads.",badge:""},{id:"prod-sm16",name:"SM-16 Samarat",category:"Knapsack Sprayers",price:3200,stock:45,image:"/images/knapsack_sprayer.png",specs:{Operation:"Manual Lever Pump","Tank Capacity":"16 Liters","Chamber Material":"High-Grade Polyethylene","Lance Length":"60 cm",Nozzle:"Brass adjustable"},description:"The SM-16 Samarat is a rugged, lightweight manual knapsack sprayer. Features a reversible left/right pump handle, heavy-duty pressure cylinder, and high-impact plastic tank built to last.",badge:"Budget Friendly"},{id:"prod-ls16e3",name:"Lu Shyoung LS-16E-3",category:"Battery Spray Pumps",price:7800,stock:30,image:"/images/battery_sprayer.png",specs:{"Battery Type":"12V 8Ah Sealed Lead-Acid","Tank Capacity":"16 Liters","Work Time":"4-6 Hours on single charge","Pump Type":"12V Diaphragm Micro Pump","Max Flow":"3.1 L/min"},description:"The Lu Shyoung LS-16E-3 is a battery-powered sprayer that eliminates manual pumping fatigue. It runs on a rechargeable 12V battery, operating quietly with an auto-cut pressure switch. Features adjustable pressure dial and multi-hole nozzle attachments.",badge:"Eco Pick"}],V=[{email:"admin@makecorner.com",password:"admin123",username:"Admin Manager",role:"admin",joinedDate:"2026-01-10"},{email:"farmer@gmail.com",password:"farmer123",username:"John Farmer",role:"customer",joinedDate:"2026-05-15"}],G=[{id:"ord-1001",customerEmail:"farmer@gmail.com",customerName:"John Farmer",date:"2026-05-15",items:[{productId:"prod-ls30",name:"Lu Shyoung LS-30",price:28500,quantity:1}],total:28500,status:"delivered"},{id:"ord-1002",customerEmail:"farmer@gmail.com",customerName:"John Farmer",date:"2026-06-01",items:[{productId:"prod-ls16e3",name:"Lu Shyoung LS-16E-3",price:7800,quantity:2},{productId:"prod-sm16",name:"SM-16 Samarat",price:3200,quantity:1}],total:18800,status:"pending"}],J=[{id:"ev-1",title:"Agri-Tech Expo 2026",date:"2026-07-10",location:"Hall A, Agricultural Convention Center",description:"Join us at our stall to view the complete lineup of Lu Shyoung LS-series heavy-duty power plunger sprayers. Live demonstrations and exclusive event-only discounts will be available.",badge:"Exhibition"},{id:"ev-2",title:"Sprayer Maintenance Workshop",date:"2026-06-25",location:"Make Corner Training Facility / Virtual Stream",description:"Learn how to clean plungers, replace pressure packings, and service 2-stroke engines. Perfect for maintaining peak efficiency and extending equipment life.",badge:"Training"}];function H(e,s){const a=localStorage.getItem(e);if(!a)return localStorage.setItem(e,JSON.stringify(s)),s;try{return JSON.parse(a)}catch(r){return console.error("Error parsing localstorage key:",e,r),s}}function x(e,s){localStorage.setItem(e,JSON.stringify(s)),Y()}let S=H("mc_products",W),A=H("mc_users",V),z=H("mc_orders",G),C=H("mc_events",J),q=H("mc_current_user",null);const K=[];function Y(){K.forEach(e=>{try{e()}catch(s){console.error("Error in state change listener",s)}})}const f={getProducts(){return S},getProductById(e){return S.find(s=>s.id===e)},saveProduct(e){const s=S.findIndex(a=>a.id===e.id);s>-1?S[s]=e:S.push(e),x("mc_products",S)},deleteProduct(e){S=S.filter(s=>s.id!==e),x("mc_products",S)},adjustPrice(e,s){const a=S.find(r=>r.id===e);a&&(a.price=parseFloat(s),x("mc_products",S))},getUsers(){return A},registerUser(e,s,a){if(A.some(i=>i.email.toLowerCase()===s.toLowerCase()))throw new Error("A user with this email is already registered.");const t={username:e,email:s,password:a,role:"customer",joinedDate:new Date().toISOString().split("T")[0]};return A.push(t),x("mc_users",A),t},loginUser(e,s){const a=A.find(r=>r.email.toLowerCase()===e.toLowerCase()&&r.password===s);if(!a)throw new Error("Invalid email or password.");return q=a,x("mc_current_user",q),q},logoutUser(){q=null,x("mc_current_user",null)},getCurrentUser(){return q},getOrders(){return z},updateOrderStatus(e,s){const a=z.find(r=>r.id===e);a&&(a.status=s,x("mc_orders",z))},getEvents(){return C},saveEvent(e){const s=C.findIndex(a=>a.id===e.id);s>-1?C[s]=e:C.push(e),x("mc_events",C)},deleteEvent(e){C=C.filter(s=>s.id!==e),x("mc_events",C)}};(function(){const a=localStorage.getItem("mc_products");if(a)try{const r=JSON.parse(a);r.length>0&&r[0].price<1e3&&(console.log("Migrating database currency from USD to INR..."),localStorage.removeItem("mc_products"),localStorage.removeItem("mc_orders"),window.location.reload())}catch{}})();const b={powerSprayer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6M2 12h20"></path></svg>',knapsack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><path d="M9 9h6v6H9zM12 2v2M8 22h8"></path></svg>',battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="2" y="7" width="16" height="12" rx="2" ry="2"></rect><path d="M6 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M22 11h-4M22 15h-4"></path></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>',alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',orders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="21"></line></svg>',phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>'},h={showLoader(){const e=document.getElementById("loading-screen");e&&e.classList.remove("fade-out")},hideLoader(){const e=document.getElementById("loading-screen");e&&e.classList.add("fade-out")},showToast(e,s="info",a=3500){const r=document.getElementById("toast-container");if(!r)return;const t=document.createElement("div");t.className=`toast ${s}`;let i=b.info;s==="success"&&(i=b.check),s==="error"&&(i=b.alert),t.innerHTML=`
      <div class="toast-icon">${i}</div>
      <div class="toast-message">${e}</div>
    `,r.appendChild(t),t.offsetHeight,t.classList.add("show"),setTimeout(()=>{t.classList.remove("show"),t.addEventListener("transitionend",()=>{t.remove()})},a)},showModal(e){const s=document.getElementById("modal-overlay"),a=document.getElementById("modal-content-body");!s||!a||(a.innerHTML=e,s.classList.add("open"),document.body.style.overflow="hidden")},hideModal(){const e=document.getElementById("modal-overlay");e&&e.classList.remove("open"),document.body.style.overflow=""}};function F(e){return e==="Power Sprayers"?b.powerSprayer:e==="Knapsack Sprayers"?b.knapsack:e==="Battery Spray Pumps"?b.battery:b.powerSprayer}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("modal-close-btn"),s=document.getElementById("modal-overlay");e&&e.addEventListener("click",()=>h.hideModal()),s&&s.addEventListener("click",m=>{m.target===s&&h.hideModal()});const a=document.getElementById("newsletter-form");a&&a.addEventListener("submit",m=>{m.preventDefault();const w=document.getElementById("newsletter-email");w&&w.value&&(h.showToast(`Thank you for subscribing with ${w.value}!`,"success"),w.value="")});const r=document.getElementById("mobile-menu-btn"),t=document.getElementById("nav-menu");r&&t&&(r.addEventListener("click",()=>{r.classList.toggle("open"),t.classList.toggle("open")}),t.querySelectorAll(".nav-link").forEach(m=>{m.addEventListener("click",()=>{r.classList.remove("open"),t.classList.remove("open")})}));const i=document.getElementById("main-header");window.addEventListener("scroll",()=>{i&&(window.scrollY>50?i.classList.add("scrolled"):i.classList.remove("scrolled"))})});async function Q(e,s){const r=f.getProducts().slice(0,3);e.innerHTML=`
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-bg"></div>
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="hero-subtitle">World Class Spraying Systems</div>
          <h1 class="hero-title">
            Precision Agricultural <span>Spraying Solutions</span>
          </h1>
          <p class="hero-desc">
            Make Corner specializes in supplying industrial-grade power sprayers, knapsack sprayers, and battery spray pumps. Enhance your crop protection, reduce wastage, and secure optimal yields with Lu Shyoung equipment.
          </p>
          <div class="hero-actions">
            <a href="#shop" class="btn btn-primary">Explore Products</a>
            <a href="#about" class="btn btn-secondary">Learn Our Story</a>
          </div>
        </div>
        <div class="hero-image-wrapper">
          <div class="hero-image-container">
            <img src="/images/power_sprayer.png" alt="Lu Shyoung LS-30 Plunger Pump on stand">
            <div class="hero-badge">
              <span class="hero-badge-number">45</span>
              <span class="hero-badge-text">Bar Max Working Pressure</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stat Counter Section -->
    <section class="stats-section">
      <div class="container stats-grid">
        <div class="stat-card">
          <div class="stat-number">10k+</div>
          <div class="stat-label">Farms Empowered</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">100%</div>
          <div class="stat-label">Genuine Parts Warranty</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">24/7</div>
          <div class="stat-label">Expert Technical Support</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">0.3s</div>
          <div class="stat-label">Instant Shut-off Valves</div>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-subtitle">Premium Selections</span>
          <h2 class="section-title">Featured Spraying Solutions</h2>
          <p class="section-desc">Handpicked agricultural sprayers optimized for reliability, spray range, and pressure consistency.</p>
        </div>

        <div class="featured-grid">
          ${r.map(t=>X(t)).join("")}
        </div>

        <div class="featured-actions">
          <a href="#shop" class="btn btn-secondary">View Complete Shop Catalog</a>
        </div>
      </div>
    </section>

    <!-- Interactive Crop Care Features Section -->
    <section class="section-padding" style="background: var(--color-surface); border-top: var(--glass-border);">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-subtitle">Engineered for Farms</span>
          <h2 class="section-title">Why Professionals Trust Lu Shyoung</h2>
          <p class="section-desc">Our spraying equipment features unmatched craftsmanship and technical enhancements to make pest and disease management simpler.</p>
        </div>

        <div class="features-grid">
          <div class="feature-card glass-card">
            <div class="feature-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 class="feature-title">High Pressure Plungers</h3>
            <p class="feature-desc">Fitted with ceramic-coated cylinders that resist corrosion and wear from heavy chemical applications, maintaining output pressure year after year.</p>
          </div>

          <div class="feature-card glass-card">
            <div class="feature-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <h3 class="feature-title">Consistent Flow Distribution</h3>
            <p class="feature-desc">Engineered relief valves prevent pressure surges, ensuring spray droplets remain at a uniform micron size for maximum leaf coverage.</p>
          </div>

          <div class="feature-card glass-card">
            <div class="feature-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>
            </div>
            <h3 class="feature-title">Low-Emission Motors</h3>
            <p class="feature-desc">Our power and knapsack engine variations exceed environmental emission targets, reducing fuel consumption while keeping pump flow high.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="section-padding testimonials-section">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-subtitle">Success Stories</span>
          <h2 class="section-title">Trusted By Growers</h2>
          <p class="section-desc">Hear how agricultural operations improved efficiency using our spraying units.</p>
        </div>

        <div class="testimonials-carousel-wrapper">
          <div class="testimonials-track" id="testimonials-track">
            <!-- Slide 1 -->
            <div class="testimonial-slide">
              <div class="testimonial-card">
                <p class="testimonial-quote">"The Lu Shyoung LS-30 plunger pump has transformed our orchard spraying program. We run three nozzles on a single pump and the pressure stays absolutely steady. Outstanding reliability."</p>
                <div class="testimonial-author">
                  <div class="author-avatar">AM</div>
                  <span class="author-name">Arthur Miller</span>
                  <span class="author-role">Commercial Vineyard Owner</span>
                </div>
              </div>
            </div>
            <!-- Slide 2 -->
            <div class="testimonial-slide">
              <div class="testimonial-card">
                <p class="testimonial-quote">"As a smallholder, the SM-16 Samarat was exactly what I needed. It is lightweight, the straps are padded, and pumping takes very little effort compared to my old manual sprayers."</p>
                <div class="testimonial-author">
                  <div class="author-avatar">RP</div>
                  <span class="author-name">Raj Patel</span>
                  <span class="author-role">Organic Vegetable Farmer</span>
                </div>
              </div>
            </div>
            <!-- Slide 3 -->
            <div class="testimonial-slide">
              <div class="testimonial-card">
                <p class="testimonial-quote">"Upgraded to the LS-16E-3 battery sprayer last season. The 12V battery lasts for hours, allowing us to cover three greenhouse blocks without recharging. Saved us hours of labor."</p>
                <div class="testimonial-author">
                  <div class="author-avatar">SL</div>
                  <span class="author-name">Sarah Lindqvist</span>
                  <span class="author-role">Greenhouse Manager</span>
                </div>
              </div>
            </div>
          </div>

          <div class="carousel-controls">
            <button class="carousel-control-btn" id="prev-testimonial-btn" aria-label="Previous Testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <div class="carousel-indicators" id="carousel-indicators">
              <span class="carousel-dot active" data-index="0"></span>
              <span class="carousel-dot" data-index="1"></span>
              <span class="carousel-dot" data-index="2"></span>
            </div>
            <button class="carousel-control-btn" id="next-testimonial-btn" aria-label="Next Testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,Z(e),ee()}function X(e){const s=F(e.category),a=Object.entries(e.specs).slice(0,3),r=e.image?`<img src="${e.image}" alt="${e.name}">`:s;return`
    <div class="product-card">
      <div class="product-card-img-container">
        ${e.badge?`<span class="product-badge">${e.badge}</span>`:""}
        ${r}
      </div>
      <div class="product-card-content">
        <span class="product-card-category">${e.category}</span>
        <h3 class="product-card-title">${e.name}</h3>
        <p class="product-card-desc-snippet" title="${e.description}">${e.description}</p>
        <div class="product-card-specs">
          ${a.map(([t,i])=>`<span class="spec-tag">${t}: ${i}</span>`).join("")}
        </div>

        <div class="product-card-footer">
          <span class="product-card-price">₹${e.price.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
          <div style="display: flex; gap: 8px; width: 100%;">
            <button class="btn btn-secondary btn-view-details btn-full-width" data-id="${e.id}" style="padding: 8px 16px; font-size: 0.8rem;">View Specs</button>
          </div>
        </div>
      </div>
    </div>
  `}function Z(e){e.querySelectorAll(".btn-view-details").forEach(s=>{s.addEventListener("click",a=>{const r=a.target.dataset.id,t=f.getProductById(r);if(t){const i=F(t.category),m=Object.entries(t.specs).map(([d,u])=>`<tr><td>${d}</td><td>${u}</td></tr>`).join(""),w=t.image?`<img src="${t.image}" alt="${t.name}">`:i;h.showModal(`
          <div class="product-detail-modal-layout">
            <div class="product-detail-img-wrapper">
              ${w}
            </div>
            <div class="product-detail-info">
              <span class="product-detail-category">${t.category}</span>
              <h2 class="product-detail-title">${t.name}</h2>
              <span class="product-detail-price">₹${t.price.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
              <p class="product-detail-desc">${t.description}</p>
              
              <h4 style="margin-top: 12px; color: var(--color-primary);">Technical Specifications</h4>
              <table class="product-detail-specs-table">
                <tbody>
                  ${m}
                  <tr><td>Stock Status</td><td>${t.stock>0?`${t.stock} units available`:'<span style="color: var(--color-error)">Out of Stock</span>'}</td></tr>
                </tbody>
              </table>

              <div class="product-detail-actions">
                <button class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('open')">Close</button>
              </div>
            </div>
          </div>
        `)}})})}function ee(){const e=document.getElementById("testimonials-track"),s=document.getElementById("prev-testimonial-btn"),a=document.getElementById("next-testimonial-btn"),r=document.getElementById("carousel-indicators");if(!e||!s||!a)return;const t=Array.from(e.children);let i=0;const m=d=>{d<0&&(d=t.length-1),d>=t.length&&(d=0),i=d,e.style.transform=`translateX(-${i*100}%)`,r&&Array.from(r.children).forEach((u,l)=>{l===i?u.classList.add("active"):u.classList.remove("active")})};s.addEventListener("click",()=>m(i-1)),a.addEventListener("click",()=>m(i+1)),r&&Array.from(r.children).forEach(d=>{d.addEventListener("click",u=>{const l=parseInt(u.target.dataset.index);m(l)})});const w=setInterval(()=>{document.getElementById("testimonials-track")?m(i+1):clearInterval(w)},7e3)}async function te(e,s){e.innerHTML=`
    <!-- About Story Section -->
    <section class="section-padding">
      <div class="container about-hero-grid">
        <div class="about-story">
          <span class="section-subtitle">Our Heritage</span>
          <h1 class="section-title" style="margin-bottom: 24px;">Specialized in Crop Protection Since 2011</h1>
          <p>
            Make Corner (originally established as Mech Corner) was founded with a single mission: to provide farmers with durable, highly-efficient agricultural spraying equipment that withstands the test of time. Over the last decade, we have established ourselves as the premier distributor of Lu Shyoung pressure pumps and spray accessories.
          </p>
          <p>
            Whether it's custom power sprayer rigs with multiple outlets, comfortable motorized backpack knapsacks, or rechargeable eco-friendly battery sprayers, our solutions are engineered to minimize pesticide and herbicide waste while maximizing crop surface area penetration.
          </p>
          <p>
            We operate out of our state-of-the-art training and repair facilities, offering local growers hands-on workshops, repair calibrations, and immediate access to original spares to ensure zero downtime during critical spraying seasons.
          </p>
        </div>
        <div class="hero-image-wrapper">
          <div class="hero-image-container" style="height: 380px;">
            <div class="hero-image-fallback">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <h3>Make Corner Care & Spares</h3>
              <p>Certified Technicians & Maintenance</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values Accordion Section -->
    <section class="section-padding" style="background: var(--color-surface); border-top: var(--glass-border); border-bottom: var(--glass-border);">
      <div class="container" style="max-width: 800px;">
        <div class="section-title-wrapper">
          <span class="section-subtitle">What Guides Us</span>
          <h2 class="section-title">Our Guiding Principles</h2>
          <p class="section-desc">We base our daily business and custom assemblies on these core commitments to our grower community.</p>
        </div>

        <div class="about-values-accordion">
          <!-- Accordion Item 1 -->
          <div class="accordion-item active">
            <div class="accordion-header">
              <h3 class="accordion-title">1. Engineered Precision & Quality</h3>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="accordion-body">
              <p style="padding-top: 8px;">
                We refuse to deal in substandard materials. Every plunger pump, nozzle body, and delivery hose we sell is tested in-house. We maintain a full inventory of original Lu Shyoung stainless steel plungers, valve kits, and leather gaskets to guarantee your equipment works season after season.
              </p>
            </div>
          </div>

          <!-- Accordion Item 2 -->
          <div class="accordion-item">
            <div class="accordion-header">
              <h3 class="accordion-title">2. Environmental Sustainability</h3>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="accordion-body">
              <p style="padding-top: 8px;">
                Over-spraying degrades soils and wastes valuable chemicals. By focusing on adjustable nozzles and flow control valves, we assist farmers in calibrating sprayer pressure to deliver optimal droplet size (microns), reducing chemical runoffs and drift.
              </p>
            </div>
          </div>

          <!-- Accordion Item 3 -->
          <div class="accordion-item">
            <div class="accordion-header">
              <h3 class="accordion-title">3. Absolute Farmer Support</h3>
              <svg class="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="accordion-body">
              <p style="padding-top: 8px;">
                Farming doesn't wait for office hours. We offer active technical support guides, free maintenance inspections, and step-by-step videos on packing washer replacements to keep you spraying without interruption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Members Section -->
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-subtitle">The Experts</span>
          <h2 class="section-title">Meet Our Spraying Specialists</h2>
          <p class="section-desc">Our dedicated team has decades of combined experience in agricultural machinery, fluid dynamics, and customer support.</p>
        </div>

        <div class="team-grid">
          <!-- Member 1 -->
          <div class="team-card glass-card">
            <div class="team-avatar">JC</div>
            <h3 class="team-name">Jacob Chen</h3>
            <span class="team-role">Founder & Chief Engineer</span>
            <p class="team-bio">With over 20 years in mechanical pump systems, Jacob custom-builds all tractor and engine-driven sprayer systems for local clients.</p>
          </div>

          <!-- Member 2 -->
          <div class="team-card glass-card">
            <div class="team-avatar">MS</div>
            <h3 class="team-name">Marcus Sterling</h3>
            <span class="team-role">Head of Technical Support</span>
            <p class="team-bio">Marcus oversees parts testing and organizes our seasonal maintenance workshops. If you have plunger leaks, Marcus knows the fix.</p>
          </div>

          <!-- Member 3 -->
          <div class="team-card glass-card">
            <div class="team-avatar">AL</div>
            <h3 class="team-name">Anna Lopez</h3>
            <span class="team-role">Customer Care & Logistics</span>
            <p class="team-bio">Anna coordinates fast orders dispatch and catalog deliveries, making sure farms receive knapsack sprayers and replacement parts overnight.</p>
          </div>
        </div>
      </div>
    </section>
  `,se(e)}function se(e){const s=e.querySelectorAll(".accordion-item");s.forEach(a=>{if(a.querySelector(".accordion-header").addEventListener("click",()=>{const t=a.classList.contains("active");if(s.forEach(i=>{i.classList.remove("active");const m=i.querySelector(".accordion-body");m&&(m.style.maxHeight="0")}),!t){a.classList.add("active");const i=a.querySelector(".accordion-body");i&&(i.style.maxHeight=i.scrollHeight+"px")}}),a.classList.contains("active")){const t=a.querySelector(".accordion-body");t&&(t.style.maxHeight=t.scrollHeight+"px")}})}let T="All",O="",N="",D="",E="price-low";async function ae(e,s){s&&s.category?T=s.category:s||(T="All");const a=["All","Power Sprayers","Knapsack Sprayers","Battery Spray Pumps"],r=()=>{const d=f.getProducts(),u=l=>l==="All"?d.length:d.filter(n=>n.category===l).length;e.innerHTML=`
      <section class="section-padding">
        <div class="container">
          <div class="section-title-wrapper" style="margin-bottom: 40px;">
            <span class="section-subtitle">Store Catalog</span>
            <h1 class="section-title">Professional Spraying Solutions</h1>
            <p class="section-desc">Find premium high pressure, motorized backpack, and battery spray pumps with factory-backed support.</p>
          </div>

          <div class="shop-layout">
            <!-- Sidebar Filters -->
            <aside class="shop-filters-sidebar">
              <div class="glass-card">
                <h3 class="filter-group-title">Equipment Categories</h3>
                <ul class="category-filter-list">
                  ${a.map(l=>`
                    <li>
                      <button class="category-filter-btn ${T===l?"active":""}" data-category="${l}">
                        <span>${l}</span>
                        <span class="category-count">${u(l)}</span>
                      </button>
                    </li>
                  `).join("")}
                </ul>
              </div>

              <div class="glass-card">
                <h3 class="filter-group-title">Price Range (₹)</h3>
                <div class="price-range-container">
                  <div class="price-inputs">
                    <div class="price-input-wrapper">
                      <span>₹</span>
                      <input type="number" id="min-price-filter" class="price-field" placeholder="Min" value="${N}">
                    </div>
                    <span style="color: var(--color-text-muted)">to</span>
                    <div class="price-input-wrapper">
                      <span>₹</span>
                      <input type="number" id="max-price-filter" class="price-field" placeholder="Max" value="${D}">
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <!-- Products List Main Area -->
            <div class="shop-main-content">
              <div class="shop-controls">
                <!-- Search -->
                <div class="shop-search-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input type="text" id="shop-search-input" class="shop-search-input" placeholder="Search sprayers, e.g. LS-30..." value="${O}">
                </div>

                <!-- Sort Dropdown -->
                <select id="shop-sort-select" class="shop-sort-dropdown" aria-label="Sort products list">
                  <option value="price-low" ${E==="price-low"?"selected":""}>Price: Low to High</option>
                  <option value="price-high" ${E==="price-high"?"selected":""}>Price: High to Low</option>
                  <option value="name-az" ${E==="name-az"?"selected":""}>Alphabetical: A-Z</option>
                  <option value="name-za" ${E==="name-za"?"selected":""}>Alphabetical: Z-A</option>
                </select>
              </div>

              <!-- Product Grid -->
              <div class="shop-products-grid" id="shop-products-grid">
                <!-- Filled dynamically via drawProducts() -->
              </div>
            </div>
          </div>
        </div>
      </section>
    `,i(),t()},t=()=>{const d=document.getElementById("shop-products-grid");if(!d)return;let u=f.getProducts();if(T!=="All"&&(u=u.filter(l=>l.category===T)),O.trim()!==""){const l=O.toLowerCase();u=u.filter(n=>n.name.toLowerCase().includes(l)||n.category.toLowerCase().includes(l)||n.description.toLowerCase().includes(l))}if(N!==""&&(u=u.filter(l=>l.price>=parseFloat(N))),D!==""&&(u=u.filter(l=>l.price<=parseFloat(D))),u.sort((l,n)=>E==="price-low"?l.price-n.price:E==="price-high"?n.price-l.price:E==="name-az"?l.name.localeCompare(n.name):E==="name-za"?n.name.localeCompare(l.name):0),u.length===0){d.innerHTML=`
        <div class="shop-no-results">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          <h3>No Equipment Found</h3>
          <p>We couldn't find any sprayers matching your criteria. Try adjusting your filters or search keywords.</p>
        </div>
      `;return}d.innerHTML=u.map(l=>m(l)).join(""),w(d)},i=()=>{e.querySelectorAll(".category-filter-btn").forEach(c=>{c.addEventListener("click",p=>{const o=p.currentTarget;T=o.dataset.category,e.querySelectorAll(".category-filter-btn").forEach(y=>y.classList.remove("active")),o.classList.add("active"),t()})});const d=document.getElementById("shop-search-input");d&&d.addEventListener("input",c=>{O=c.target.value,t()});const u=document.getElementById("min-price-filter"),l=document.getElementById("max-price-filter");u&&u.addEventListener("input",c=>{N=c.target.value,t()}),l&&l.addEventListener("input",c=>{D=c.target.value,t()});const n=document.getElementById("shop-sort-select");n&&n.addEventListener("change",c=>{E=c.target.value,t()})},m=d=>{const u=F(d.category),l=Object.entries(d.specs).slice(0,3),n=d.image?`<img src="${d.image}" alt="${d.name}">`:u;return`
      <div class="product-card">
        <div class="product-card-img-container">
          ${d.badge?`<span class="product-badge">${d.badge}</span>`:""}
          ${n}
        </div>
        <div class="product-card-content">
          <span class="product-card-category">${d.category}</span>
          <h3 class="product-card-title">${d.name}</h3>
          <p class="product-card-desc-snippet" title="${d.description}">${d.description}</p>
          <div class="product-card-specs">
            ${l.map(([c,p])=>`<span class="spec-tag">${c}: ${p}</span>`).join("")}
          </div>

        <div class="product-card-footer">
          <span class="product-card-price">₹${d.price.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
          <div style="display: flex; gap: 8px; width: 100%;">
            <button class="btn btn-secondary btn-shop-view-details btn-full-width" data-id="${d.id}" style="padding: 8px 16px; font-size: 0.8rem;">View Specs</button>
          </div>
        </div>
        </div>
      </div>
    `},w=d=>{d.querySelectorAll(".btn-shop-view-details").forEach(u=>{u.addEventListener("click",l=>{const n=l.target.dataset.id,c=f.getProductById(n);if(c){const p=F(c.category),o=Object.entries(c.specs).map(([v,g])=>`<tr><td>${v}</td><td>${g}</td></tr>`).join(""),y=c.image?`<img src="${c.image}" alt="${c.name}">`:p;h.showModal(`
            <div class="product-detail-modal-layout">
              <div class="product-detail-img-wrapper">
                ${y}
              </div>
              <div class="product-detail-info">
                <span class="product-detail-category">${c.category}</span>
                <h2 class="product-detail-title">${c.name}</h2>
                <span class="product-detail-price">₹${c.price.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
                <p class="product-detail-desc">${c.description}</p>
                
                <h4 style="margin-top: 12px; color: var(--color-primary);">Technical Specifications</h4>
                <table class="product-detail-specs-table">
                  <tbody>
                    ${o}
                    <tr><td>Stock Status</td><td>${c.stock>0?`${c.stock} units available`:'<span style="color: var(--color-error)">Out of Stock</span>'}</td></tr>
                  </tbody>
                </table>

                <div class="product-detail-actions">
                  <button class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('open')">Close</button>
                </div>
              </div>
            </div>
          `)}})})};r()}async function re(e,s){e.innerHTML=`
    <section class="section-padding">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-subtitle">Get In Touch</span>
          <h1 class="section-title">We're Here to Help</h1>
          <p class="section-desc">Connect with agricultural spraying experts. Get pricing quotes, technical advice, or service scheduling.</p>
        </div>

        <div class="contact-layout">
          <!-- Form Section -->
          <div class="glass-card contact-form-wrapper">
            <h3 style="color: #fff; font-size: 1.5rem; margin-bottom: 12px;">Send an Inquiry</h3>
            <form id="contact-inquiry-form" class="contact-form" novalidate>
              <div class="form-grid-2">
                <div class="form-group">
                  <label for="contact-name" class="form-label">Full Name *</label>
                  <input type="text" id="contact-name" class="form-input" placeholder="e.g. John Doe" required>
                  <div class="form-error-msg" id="err-name" style="display: none;">Name is required (minimum 3 characters).</div>
                </div>
                <div class="form-group">
                  <label for="contact-email" class="form-label">Email Address *</label>
                  <input type="email" id="contact-email" class="form-input" placeholder="e.g. john@farm.com" required>
                  <div class="form-error-msg" id="err-email" style="display: none;">Please enter a valid email address.</div>
                </div>
              </div>

              <div class="form-grid-2" style="margin-top: 16px;">
                <div class="form-group">
                  <label for="contact-phone" class="form-label">Phone Number</label>
                  <input type="tel" id="contact-phone" class="form-input" placeholder="e.g. +1 (555) 019-2834">
                </div>
                <div class="form-group">
                  <label for="contact-interest" class="form-label">Equipment of Interest</label>
                  <select id="contact-interest" class="form-select" aria-label="Select equipment of interest">
                    <option value="general">General Support / Parts</option>
                    <option value="power">Lu Shyoung Power Sprayers</option>
                    <option value="knapsack">Knapsack Sprayers (Manual / Power)</option>
                    <option value="battery">Battery Spray Pumps</option>
                  </select>
                </div>
              </div>

              <div class="form-group" style="margin-top: 16px;">
                <label for="contact-message" class="form-label">Your Message *</label>
                <textarea id="contact-message" class="form-textarea" rows="5" placeholder="Specify model questions or custom sprayer setups..." required></textarea>
                <div class="form-error-msg" id="err-message" style="display: none;">Message is required (minimum 10 characters).</div>
              </div>

              <button type="submit" class="btn btn-primary" style="margin-top: 24px; align-self: flex-start;">
                Submit Message
              </button>
            </form>
          </div>

          <!-- Info & Interactive Map Section -->
          <div class="contact-info-cards">
            <div class="contact-info-card glass-card">
              <div class="contact-card-icon">
                ${b.phone}
              </div>
              <div class="contact-card-info">
                <h4>Call Our Service Hub</h4>
                <p>+1 (555) 309-8080</p>
                <p style="font-size: 0.85rem;">Mon - Sat: 8:00 AM - 6:00 PM</p>
              </div>
            </div>

            <div class="contact-info-card glass-card">
              <div class="contact-card-icon">
                ${b.mail}
              </div>
              <div class="contact-card-info">
                <h4>Email Support Desk</h4>
                <p>support@makecorner.com</p>
                <p style="font-size: 0.85rem;">We reply within 12 business hours</p>
              </div>
            </div>

            <div class="contact-info-card glass-card">
              <div class="contact-card-icon">
                ${b.map}
              </div>
              <div class="contact-card-info">
                <h4>Main Headquarters</h4>
                <p>102 Orchard Lane, Agri Industrial Hub, TX 75001</p>
                <p style="font-size: 0.85rem;">Visit us for live flow tests and parts matching</p>
              </div>
            </div>

            <!-- Simulated Map -->
            <div class="map-canvas-container">
              <div class="simulated-map" id="simulated-map-container">
                <div class="map-grid-lines"></div>
                
                <!-- Pulsing Pin -->
                <div class="map-pin" id="map-interactive-pin">
                  <div class="map-pin-pulse"></div>
                  <div class="map-pin-dot"></div>
                </div>

                <!-- Info Box Overlay -->
                <div class="map-popup" id="map-tooltip-popup" style="display: none;">
                  <div class="map-popup-title">Make Corner HQ</div>
                  <div>102 Orchard Lane</div>
                  <div style="font-size: 0.75rem; color: var(--color-accent); font-weight: 600; margin-top: 4px;">Click to Hide</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,ie(),ne()}function ie(e){const s=document.getElementById("contact-inquiry-form");s&&s.addEventListener("submit",a=>{a.preventDefault();const r=document.getElementById("contact-name"),t=document.getElementById("contact-email"),i=document.getElementById("contact-message"),m=document.getElementById("err-name"),w=document.getElementById("err-email"),d=document.getElementById("err-message");let u=!0;!r.value||r.value.trim().length<3?(r.classList.add("error"),m.style.display="block",u=!1):(r.classList.remove("error"),m.style.display="none");const l=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;!t.value||!l.test(t.value)?(t.classList.add("error"),w.style.display="block",u=!1):(t.classList.remove("error"),w.style.display="none"),!i.value||i.value.trim().length<10?(i.classList.add("error"),d.style.display="block",u=!1):(i.classList.remove("error"),d.style.display="none"),u?(h.showToast(`Thank you, ${r.value}! Your message has been sent to our tech team.`,"success"),s.reset()):h.showToast("Please correct form validation errors.","error")})}function ne(e){const s=document.getElementById("map-interactive-pin"),a=document.getElementById("map-tooltip-popup");if(!s||!a)return;s.addEventListener("click",t=>{t.stopPropagation(),a.style.display==="none"?a.style.display="block":a.style.display="none"});const r=document.getElementById("simulated-map-container");r&&r.addEventListener("click",()=>{a.style.display="none"})}let I="signin";async function oe(e,s){if(f.getCurrentUser()){window.location.hash="#home";return}const a=()=>{e.innerHTML=`
      <section class="section-padding">
        <div class="container">
          <div class="auth-wrapper glass-card">
            <!-- Tabs -->
            <div class="auth-tabs">
              <button class="auth-tab-btn ${I==="signin"?"active":""}" id="tab-btn-signin">Sign In</button>
              <button class="auth-tab-btn ${I==="signup"?"active":""}" id="tab-btn-signup">Sign Up</button>
            </div>

            <!-- View Forms -->
            <div id="auth-forms-container">
              ${I==="signin"?r():t()}
            </div>

            <div class="auth-footer" id="auth-tip-box">
              ${I==="signin"?'<strong style="color: var(--color-accent)">Welcome to Make Corner</strong>':"Standard customer accounts default to Farmer shop access."}
            </div>
          </div>
        </div>
      </section>
    `,i(),m()},r=()=>`
    <form id="signin-form" class="auth-form" novalidate>
      <div class="form-group">
        <label for="signin-email" class="form-label">Email Address</label>
        <input type="email" id="signin-email" class="form-input" placeholder="e.g. farmer@gmail.com" required>
        <div class="form-error-msg" id="err-signin-email" style="display: none;">Enter a valid email address.</div>
      </div>
      <div class="form-group">
        <label for="signin-password" class="form-label">Password</label>
        <input type="password" id="signin-password" class="form-input" placeholder="••••••••" required>
        <div class="form-error-msg" id="err-signin-pass" style="display: none;">Password cannot be empty.</div>
      </div>
      <button type="submit" class="btn btn-primary btn-full-width" style="margin-top: 10px;">Sign In</button>
    </form>
  `,t=()=>`
    <form id="signup-form" class="auth-form" novalidate>
      <div class="form-group">
        <label for="signup-username" class="form-label">Farmer / Business Name</label>
        <input type="text" id="signup-username" class="form-input" placeholder="e.g. John Farmer" required>
        <div class="form-error-msg" id="err-signup-user" style="display: none;">Name must be at least 3 characters.</div>
      </div>
      <div class="form-group">
        <label for="signup-email" class="form-label">Email Address</label>
        <input type="email" id="signup-email" class="form-input" placeholder="e.g. grower@gmail.com" required>
        <div class="form-error-msg" id="err-signup-email" style="display: none;">Enter a valid email address.</div>
      </div>
      <div class="form-group">
        <label for="signup-password" class="form-label">Password</label>
        <input type="password" id="signup-password" class="form-input" placeholder="Min 6 characters" required>
        <div class="form-error-msg" id="err-signup-pass" style="display: none;">Password must be at least 6 characters.</div>
      </div>
      <button type="submit" class="btn btn-primary btn-full-width" style="margin-top: 10px;">Create Account</button>
    </form>
  `,i=()=>{const w=document.getElementById("tab-btn-signin"),d=document.getElementById("tab-btn-signup");w&&w.addEventListener("click",()=>{I!=="signin"&&(I="signin",a())}),d&&d.addEventListener("click",()=>{I!=="signup"&&(I="signup",a())})},m=()=>{const w=document.getElementById("signin-form");w&&w.addEventListener("submit",u=>{u.preventDefault();const l=document.getElementById("signin-email"),n=document.getElementById("signin-password"),c=document.getElementById("err-signin-email"),p=document.getElementById("err-signin-pass");let o=!0;const y=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;if(!l.value||!y.test(l.value)?(l.classList.add("error"),c.style.display="block",o=!1):(l.classList.remove("error"),c.style.display="none"),n.value?(n.classList.remove("error"),p.style.display="none"):(n.classList.add("error"),p.style.display="block",o=!1),o)try{const v=f.loginUser(l.value,n.value);h.showToast(`Welcome back, ${v.username}!`,"success"),v.role==="admin"?window.location.hash="#admin":window.location.hash="#shop"}catch(v){h.showToast(v.message,"error")}});const d=document.getElementById("signup-form");d&&d.addEventListener("submit",u=>{u.preventDefault();const l=document.getElementById("signup-username"),n=document.getElementById("signup-email"),c=document.getElementById("signup-password"),p=document.getElementById("err-signup-user"),o=document.getElementById("err-signup-email"),y=document.getElementById("err-signup-pass");let v=!0;!l.value||l.value.trim().length<3?(l.classList.add("error"),p.style.display="block",v=!1):(l.classList.remove("error"),p.style.display="none");const g=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;if(!n.value||!g.test(n.value)?(n.classList.add("error"),o.style.display="block",v=!1):(n.classList.remove("error"),o.style.display="none"),!c.value||c.value.length<6?(c.classList.add("error"),y.style.display="block",v=!1):(c.classList.remove("error"),y.style.display="none"),v)try{f.registerUser(l.value,n.value,c.value),h.showToast("Account successfully created! Please log in.","success"),I="signin",a()}catch(k){h.showToast(k.message,"error")}})};a()}let L="dashboard";async function le(e,s){const a=f.getCurrentUser(),r=()=>{e.innerHTML=`
      <section class="section-padding">
        <div class="container admin-layout">
          <!-- Sidebar Navigation -->
          <aside class="admin-sidebar glass-card">
            <div class="admin-user-profile">
              <div class="admin-avatar">
                ${a?a.username.charAt(0).toUpperCase():"A"}
              </div>
              <div>
                <div class="admin-username">${a?a.username:"Administrator"}</div>
                <span class="admin-role-badge">System Admin</span>
              </div>
            </div>

            <nav class="admin-nav">
              <button class="admin-nav-btn ${L==="dashboard"?"active":""}" data-tab="dashboard">
                ${b.dashboard} Overview
              </button>
              <button class="admin-nav-btn ${L==="products"?"active":""}" data-tab="products">
                ${b.powerSprayer} Products Manager
              </button>
              <button class="admin-nav-btn ${L==="orders"?"active":""}" data-tab="orders">
                ${b.orders} Orders Ledger
              </button>
              <button class="admin-nav-btn ${L==="customers"?"active":""}" data-tab="customers">
                ${b.users} Customers List
              </button>
              <button class="admin-nav-btn ${L==="events"?"active":""}" data-tab="events">
                ${b.calendar} Marketing Events
              </button>
            </nav>

            <button class="btn btn-secondary btn-full-width admin-logout-btn" id="admin-sidebar-logout-btn">
              Sign Out
            </button>
          </aside>

          <!-- Main Viewport -->
          <div class="admin-main-viewport" id="admin-main-viewport">
            <!-- Content will be drawn dynamically based on active tab -->
          </div>
        </div>
      </section>
    `,l(),t()},t=()=>{const n=document.getElementById("admin-main-viewport");n&&(L==="dashboard"&&i(n),L==="products"&&m(n),L==="orders"&&w(n),L==="customers"&&d(n),L==="events"&&u(n))},i=n=>{const c=f.getOrders(),p=f.getProducts().length,o=f.getUsers().length,y=c.reduce((g,k)=>g+k.total,0),v=c.filter(g=>g.status==="pending").length;n.innerHTML=`
      <div class="admin-view-header">
        <h2 class="admin-view-title">Overview Dashboard</h2>
      </div>

      <!-- Metrics Cards -->
      <div class="admin-stats-grid">
        <div class="admin-stat-card glass-card">
          <div class="admin-stat-icon">${b.orders}</div>
          <div class="admin-stat-details">
            <h4>Total Sales</h4>
            <div class="admin-stat-value">₹${y.toLocaleString("en-IN",{maximumFractionDigits:0})}</div>
          </div>
        </div>
        <div class="admin-stat-card glass-card">
          <div class="admin-stat-icon">${b.check}</div>
          <div class="admin-stat-details">
            <h4>Active Orders</h4>
            <div class="admin-stat-value">${v} Pending</div>
          </div>
        </div>
        <div class="admin-stat-card glass-card">
          <div class="admin-stat-icon">${b.users}</div>
          <div class="admin-stat-details">
            <h4>Registered Farmers</h4>
            <div class="admin-stat-value">${o} Accounts</div>
          </div>
        </div>
        <div class="admin-stat-card glass-card">
          <div class="admin-stat-icon">${b.powerSprayer}</div>
          <div class="admin-stat-details">
            <h4>Total Models</h4>
            <div class="admin-stat-value">${p} Sprayers</div>
          </div>
        </div>
      </div>

      <!-- Recent Orders Section -->
      <div class="glass-card">
        <h3 style="color: var(--color-primary); margin-bottom: 20px;">Recent Purchases Log</h3>
        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Grower Name</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${c.slice(-5).reverse().map(g=>`
                <tr>
                  <td><strong>${g.id}</strong></td>
                  <td>${g.customerName}</td>
                  <td>${g.date}</td>
                  <td style="font-weight: 700;">₹${g.total.toLocaleString("en-IN",{minimumFractionDigits:2})}</td>
                  <td><span class="badge-status ${g.status}">${g.status}</span></td>
                </tr>
              `).join("")}
              ${c.length===0?'<tr><td colspan="5" style="text-align: center; color: var(--color-text-muted);">No sales recorded yet.</td></tr>':""}
            </tbody>
          </table>
        </div>
      </div>
    `},m=n=>{const c=f.getProducts();n.innerHTML=`
      <div class="admin-view-header">
        <h2 class="admin-view-title">Products Inventory Manager</h2>
        <button class="btn btn-primary" id="admin-add-product-btn">
          ${b.plus} Add New Sprayer
        </button>
      </div>

      <div class="glass-card">
        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th style="width: 160px;">Price Adjust (₹)</th>
                <th>Stock Units</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="admin-products-table-body">
              ${c.map(o=>{const y=o.image?`<img src="${o.image}" alt="${o.name}">`:F(o.category);return`
                  <tr data-id="${o.id}">
                    <td>
                      <div class="admin-table-product-cell">
                        <div class="admin-table-product-icon">${y}</div>
                        <div>
                          <strong>${o.name}</strong>
                          ${o.badge?`<span style="background: var(--color-accent); color: #fff; font-size: 0.65rem; font-weight: 700; padding: 2px 6px; border-radius: 20px; margin-left: 6px;">${o.badge}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>${o.category}</td>
                    <td>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <input type="number" class="form-input admin-price-adjust-field" data-id="${o.id}" value="${o.price}" style="padding: 6px 10px; font-size: 0.85rem; width: 100px; text-align: right; font-weight: 700;" step="1">
                        <button class="btn-action btn-save-price" data-id="${o.id}" title="Save Price" style="background: rgba(25, 103, 62, 0.05); color: var(--color-primary);">
                          ${b.check}
                        </button>
                      </div>
                    </td>
                    <td>
                      <input type="number" class="form-input admin-stock-adjust-field" data-id="${o.id}" value="${o.stock}" style="padding: 6px 10px; font-size: 0.85rem; width: 70px; text-align: center;">
                    </td>
                    <td>
                      <div class="admin-actions-cell">
                        <button class="btn-action btn-delete-product" data-id="${o.id}" title="Delete Sprayer">
                          ${b.trash}
                        </button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,n.querySelectorAll(".btn-save-price").forEach(o=>{o.addEventListener("click",y=>{const v=y.currentTarget.dataset.id,g=y.currentTarget.closest("tr"),k=g.querySelector(".admin-price-adjust-field"),B=g.querySelector(".admin-stock-adjust-field"),$=parseFloat(k.value),M=parseInt(B.value);if(isNaN($)||$<=0){h.showToast("Invalid price amount entered.","error");return}if(isNaN(M)||M<0){h.showToast("Invalid stock units entered.","error");return}const P=f.getProductById(v);P&&(P.price=$,P.stock=M,f.saveProduct(P),h.showToast(`Updated ${P.name} (Price: ₹${$.toLocaleString("en-IN")}, Stock: ${M}).`,"success"))})}),n.querySelectorAll(".btn-delete-product").forEach(o=>{o.addEventListener("click",y=>{const v=y.currentTarget.dataset.id,g=f.getProductById(v);g&&confirm(`Are you sure you want to remove ${g.name} from the catalog?`)&&(f.deleteProduct(v),h.showToast(`${g.name} removed from store catalog.`,"info"),m(n))})});const p=document.getElementById("admin-add-product-btn");p&&p.addEventListener("click",()=>{h.showModal(`
          <h2 style="font-family: var(--font-headings); color: var(--color-primary); margin-bottom: 24px;">Add New Spraying Equipment</h2>
          <form id="admin-create-product-form" class="auth-form">
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">Sprayer Name *</label>
                <input type="text" id="new-prod-name" class="form-input" placeholder="e.g. Lu Shyoung LS-30N" required>
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select id="new-prod-category" class="form-select">
                  <option value="Power Sprayers">Power Sprayers</option>
                  <option value="Knapsack Sprayers">Knapsack Sprayers</option>
                  <option value="Battery Spray Pumps">Battery Spray Pumps</option>
                </select>
              </div>
            </div>

            <div class="form-grid-2" style="margin-top: 16px;">
              <div class="form-group">
                <label class="form-label">Retail Price (₹) *</label>
                <input type="number" id="new-prod-price" class="form-input" placeholder="28000" required>
              </div>
              <div class="form-group">
                <label class="form-label">Initial Stock *</label>
                <input type="number" id="new-prod-stock" class="form-input" placeholder="10" required>
              </div>
            </div>

            <div class="form-group" style="margin-top: 16px;">
              <label class="form-label">Specs: Flow Rate</label>
              <input type="text" id="new-prod-spec-flow" class="form-input" placeholder="e.g. 30 L/min">
            </div>

            <div class="form-group" style="margin-top: 16px;">
              <label class="form-label">Specs: Working Pressure</label>
              <input type="text" id="new-prod-spec-press" class="form-input" placeholder="e.g. 15-45 kgf/cm²">
            </div>

            <div class="form-group" style="margin-top: 16px;">
              <label class="form-label">Description *</label>
              <textarea id="new-prod-desc" class="form-textarea" rows="4" placeholder="Enter full specifications and suitability..." required></textarea>
            </div>

            <div style="display: flex; gap: 16px; margin-top: 24px;">
              <button type="submit" class="btn btn-primary">Create Product</button>
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('open')">Cancel</button>
            </div>
          </form>
        `);const o=document.getElementById("admin-create-product-form");o&&o.addEventListener("submit",y=>{y.preventDefault();const v=document.getElementById("new-prod-name").value,g=document.getElementById("new-prod-category").value,k=parseFloat(document.getElementById("new-prod-price").value),B=parseInt(document.getElementById("new-prod-stock").value),$=document.getElementById("new-prod-spec-flow").value,M=document.getElementById("new-prod-spec-press").value,P=document.getElementById("new-prod-desc").value;if(!v||isNaN(k)||isNaN(B)||!P){h.showToast("Please complete all required fields.","error");return}let j="/images/power_sprayer.png";g==="Knapsack Sprayers"&&(j="/images/knapsack_sprayer.png"),g==="Battery Spray Pumps"&&(j="/images/battery_sprayer.png");const _={id:"prod-"+Date.now(),name:v,category:g,price:k,stock:B,image:j,specs:{"Flow Rate":$||"N/A","Working Pressure":M||"N/A"},description:P,badge:"New"};f.saveProduct(_),h.showToast(`Successfully added ${v} to store!`,"success"),h.hideModal(),m(n)})})},w=n=>{const c=f.getOrders();n.innerHTML=`
      <div class="admin-view-header">
        <h2 class="admin-view-title">Sales Orders Ledger</h2>
      </div>

      <div class="glass-card">
        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Farmer Name</th>
                <th>Purchase Date</th>
                <th>Items Ordered</th>
                <th>Total Value</th>
                <th>Dispatch Status</th>
              </tr>
            </thead>
            <tbody>
              ${c.map(p=>`
                <tr>
                  <td><strong>${p.id}</strong></td>
                  <td>
                    <div>${p.customerName}</div>
                    <div style="font-size: 0.75rem; color: var(--color-text-muted);">${p.customerEmail}</div>
                  </td>
                  <td>${p.date}</td>
                  <td>
                    <ul style="list-style: none; padding: 0; font-size: 0.8rem; color: var(--color-text-muted);">
                      ${p.items.map(o=>`<li>${o.quantity}x ${o.name}</li>`).join("")}
                    </ul>
                  </td>
                  <td style="font-weight: 700;">₹${p.total.toLocaleString("en-IN",{minimumFractionDigits:2})}</td>
                  <td>
                    <select class="form-select admin-order-status-select" data-id="${p.id}" aria-label="Change status for order ${p.id}" style="padding: 6px 10px; font-size: 0.8rem; background: var(--color-bg); width: 130px; box-shadow: none;">
                      <option value="pending" ${p.status==="pending"?"selected":""}>Pending</option>
                      <option value="shipped" ${p.status==="shipped"?"selected":""}>Shipped</option>
                      <option value="delivered" ${p.status==="delivered"?"selected":""}>Delivered</option>
                    </select>
                  </td>
                </tr>
              `).join("")}
              ${c.length===0?'<tr><td colspan="6" style="text-align: center; color: var(--color-text-muted);">No sales orders recorded yet.</td></tr>':""}
            </tbody>
          </table>
        </div>
      </div>
    `,n.querySelectorAll(".admin-order-status-select").forEach(p=>{p.addEventListener("change",o=>{const y=o.target.dataset.id,v=o.target.value;f.updateOrderStatus(y,v),h.showToast(`Order ${y} status set to ${v}.`,"success")})})},d=n=>{const c=f.getUsers();n.innerHTML=`
      <div class="admin-view-header">
        <h2 class="admin-view-title">Registered Customer Ledger</h2>
      </div>

      <div class="glass-card">
        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email Address</th>
                <th>Registered Date</th>
                <th>Account Role</th>
              </tr>
            </thead>
            <tbody>
              ${c.map(p=>`
                <tr>
                  <td><strong>${p.username}</strong></td>
                  <td>${p.email}</td>
                  <td>${p.joinedDate||"2026-01-01"}</td>
                  <td>
                    <span style="background: ${p.role==="admin"?"rgba(212,175,55,0.15)":"rgba(0,0,0,0.05)"}; 
                                 color: ${p.role==="admin"?"var(--color-accent)":"var(--color-text-muted)"};
                                 padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase;">
                      ${p.role}
                    </span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `},u=n=>{const c=f.getEvents();n.innerHTML=`
      <div class="admin-view-header">
        <h2 class="admin-view-title">Marketing Events Manager</h2>
        <button class="btn btn-primary" id="admin-add-event-btn">
          ${b.plus} Schedule Event
        </button>
      </div>

      <div class="glass-card" style="margin-bottom: 32px;">
        <div class="admin-table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Scheduled Date</th>
                <th>Location / Outlet</th>
                <th>Short Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${c.map(o=>`
                <tr>
                  <td><strong>${o.title}</strong></td>
                  <td>${o.date}</td>
                  <td>${o.location}</td>
                  <td style="max-width: 250px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${o.description}</td>
                  <td>
                    <div class="admin-actions-cell">
                      <button class="btn-action btn-delete-event" data-id="${o.id}" title="Remove Event">
                        ${b.trash}
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
              ${c.length===0?'<tr><td colspan="5" style="text-align: center; color: var(--color-text-muted);">No marketing events scheduled.</td></tr>':""}
            </tbody>
          </table>
        </div>
      </div>
    `,n.querySelectorAll(".btn-delete-event").forEach(o=>{o.addEventListener("click",y=>{const v=y.currentTarget.dataset.id,g=c.find(k=>k.id===v);g&&confirm(`Are you sure you want to delete ${g.title}?`)&&(f.deleteEvent(v),h.showToast(`${g.title} has been deleted.`,"info"),u(n))})});const p=document.getElementById("admin-add-event-btn");p&&p.addEventListener("click",()=>{h.showModal(`
          <h2 style="font-family: var(--font-headings); color: var(--color-primary); margin-bottom: 24px;">Schedule Marketing Event</h2>
          <form id="admin-create-event-form" class="auth-form">
            <div class="form-group">
              <label class="form-label">Event Title *</label>
              <input type="text" id="new-ev-title" class="form-input" placeholder="e.g. Agri-Showroom Live Demonstration" required>
            </div>
            <div class="form-grid-2" style="margin-top: 16px;">
              <div class="form-group">
                <label class="form-label">Scheduled Date *</label>
                <input type="date" id="new-ev-date" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">Location / Hub *</label>
                <input type="text" id="new-ev-loc" class="form-input" placeholder="e.g. Hub Center / Virtual" required>
              </div>
            </div>
            <div class="form-group" style="margin-top: 16px;">
              <label class="form-label">Event Description *</label>
              <textarea id="new-ev-desc" class="form-textarea" rows="4" placeholder="Enter information about the exposition, training sessions, or product focus..." required></textarea>
            </div>

            <div style="display: flex; gap: 16px; margin-top: 24px;">
              <button type="submit" class="btn btn-primary">Publish Event</button>
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('open')">Cancel</button>
            </div>
          </form>
        `);const o=document.getElementById("admin-create-event-form");o&&o.addEventListener("submit",y=>{y.preventDefault();const v=document.getElementById("new-ev-title").value,g=document.getElementById("new-ev-date").value,k=document.getElementById("new-ev-loc").value,B=document.getElementById("new-ev-desc").value;if(!v||!g||!k||!B){h.showToast("All fields are required.","error");return}const $={id:"ev-"+Date.now(),title:v,date:g,location:k,description:B,badge:"Promo"};f.saveEvent($),h.showToast(`Published Event: ${v}.`,"success"),h.hideModal(),u(n)})})},l=()=>{e.querySelectorAll(".admin-nav-btn").forEach(c=>{c.addEventListener("click",p=>{L=p.currentTarget.dataset.tab,e.querySelectorAll(".admin-nav-btn").forEach(y=>y.classList.remove("active")),p.currentTarget.classList.add("active"),t()})});const n=document.getElementById("admin-sidebar-logout-btn");n&&n.addEventListener("click",()=>{f.logoutUser(),h.showToast("Signed out of admin portal.","info"),window.location.hash="#home"})};r()}const R={"#home":Q,"#about":te,"#shop":ae,"#contact":re,"#auth":oe,"#admin":le};async function U(){const{path:e,query:s}=ce(),a=document.getElementById("app-viewport");if(!a)return;h.showLoader();const r=f.getCurrentUser();if(e==="#admin"&&(!r||r.role!=="admin")){h.showToast("Access denied. Administrator privileges required.","error"),window.location.hash="#auth",h.hideLoader();return}const t=R[e]||R["#home"];try{t?await t(a,s):a.innerHTML='<div class="container section-padding text-center"><h2>Page Not Found</h2><p>The page you are looking for does not exist.</p><a href="#home" class="btn btn-primary mt-4">Return Home</a></div>',de(e),window.scrollTo({top:0,behavior:"smooth"}),pe(e)}catch(i){console.error("Routing error:",i),a.innerHTML='<div class="container section-padding text-center"><h2>Execution Error</h2><p>Failed to render this section. Check console logs.</p></div>'}finally{setTimeout(()=>{h.hideLoader()},300)}}function ce(){const e=window.location.hash||"#home",[s,a]=e.split("?"),r=s,t={};return a&&a.split("&").forEach(i=>{const[m,w]=i.split("=");m&&(t[decodeURIComponent(m)]=decodeURIComponent(w||""))}),{path:r,query:t}}function de(e){document.querySelectorAll(".nav-menu .nav-link").forEach(m=>{m.classList.remove("active")});const a={"#home":"nav-link-home","#shop":"nav-link-shop","#about":"nav-link-about","#contact":"nav-link-contact","#auth":"nav-link-auth","#admin":"nav-link-admin"}[e];if(a){const m=document.getElementById(a);m&&m.classList.add("active")}const r=document.getElementById("nav-link-auth"),t=document.getElementById("nav-link-admin"),i=f.getCurrentUser();r&&(i?(r.textContent=`Sign Out (${i.username})`,r.href="#logout"):(r.textContent="Sign In",r.href="#auth")),t&&(i&&i.role==="admin"?t.classList.remove("hidden"):t.classList.add("hidden"))}function pe(e){const s={"#home":{title:"Make Corner | Premium Agricultural Spraying Solutions",description:"Discover agricultural sprayers from Make Corner: power sprayers, knapsack sprayers, and battery spray pumps."},"#shop":{title:"Shop Agricultural Sprayers & Equipment | Make Corner",description:"Explore the Lu Shyoung LS series. High quality power sprayers, manual knapsack sprayers, and 12V battery pumps."},"#about":{title:"Our Story & Team | Make Corner Agricultural Equipment",description:"Learn about Make Corner, our mission to support local farmers, and our line of high efficiency spray equipment."},"#contact":{title:"Contact Us | Make Corner Customer Support",description:"Get in touch with agricultural spraying experts. Access our address, simulated map, and quick support forms."},"#auth":{title:"Sign In / Sign Up | Make Corner Storefront",description:"Access your Make Corner user portal to manage purchases and browse catalog products."},"#admin":{title:"System Admin Panel | Make Corner",description:"Management portal for Make Corner catalog pricing, product inventory, and customer sales order ledgers."}},a=s[e]||s["#home"];document.title=a.title;const r=document.querySelector('meta[name="description"]');r&&r.setAttribute("content",a.description)}function ue(){window.addEventListener("hashchange",U),window.addEventListener("click",e=>{const s=e.target.closest("a");s&&s.getAttribute("href")==="#logout"&&(e.preventDefault(),f.logoutUser(),h.showToast("You have successfully signed out.","success"),window.location.hash="#home")}),U()}document.addEventListener("DOMContentLoaded",()=>{ue()});
