<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowRight, ArrowUpRight, Package, Globe2, Truck, Clock3, ShieldCheck,
  MapPin, Menu, X, ChevronDown, CircleHelp, Plane, Warehouse, Headset,
  Search, MoveRight, CheckCircle2, Boxes, Zap, BarChart3
} from 'lucide-vue-next'

const menuOpen = ref(false)
const trackingNumber = ref('')
const trackingMessage = ref('')
const quoteWeight = ref('2')
const quoteDestination = ref('international')
const quoteMessage = ref('')
const activeFaq = ref<number | null>(0)

function trackShipment() {
  trackingMessage.value = trackingNumber.value.trim()
    ? 'Tracking is not connected yet. Shipment updates will appear here once the tracking service is connected.'
    : 'Enter your tracking number to continue.'
}

function requestQuote() {
  const weight = Number(quoteWeight.value)
  if (!Number.isFinite(weight) || weight <= 0) {
    quoteMessage.value = 'Please enter a valid package weight.'
    return
  }
  quoteMessage.value = 'Your quote request form is ready for the shipping rates and booking service to be connected.'
}

const faqs = [
  { q: 'How do I track a shipment?', a: 'Enter the tracking number provided when your shipment is booked. Once live tracking is connected, this page will show the latest scan, shipment status and delivery progress.' },
  { q: 'Can I ship internationally?', a: 'SwiftExpress is being designed for domestic and international shipping. Available destinations, customs requirements and delivery estimates will depend on the operating network.' },
  { q: 'Can businesses manage multiple shipments?', a: 'Yes. The planned business workspace will support shipment management, repeat bookings, address books and shipment reporting.' },
]
</script>

<template>
  <div class="site-shell">
    <div class="topline">
      <div class="container topline-inner">
        <span><Globe2 :size="14" /> Shipping solutions for a connected world</span>
        <div class="topline-links"><a href="#help">Help centre</a><span class="top-divider"></span><a href="mailto:hello@swiftexpress.com">Contact us</a></div>
      </div>
    </div>

    <header class="header">
      <div class="container nav-wrap">
        <a class="brand" href="#" aria-label="SwiftExpress home">
          <span class="brand-mark"><Package :size="22" :stroke-width="2.5" /></span>
          <span class="brand-name">Swift<span>Express</span></span>
        </a>
        <nav class="desktop-nav">
          <a href="#services">Services <ChevronDown :size="14" /></a>
          <a href="#business">Business solutions</a>
          <a href="#network">Our network</a>
          <a href="#about">About us</a>
        </nav>
        <div class="nav-actions">
          <a class="login-link" href="mailto:hello@swiftexpress.com?subject=SwiftExpress%20account">Sign in</a>
          <a class="button button-small" href="#quote">Get a quote <ArrowUpRight :size="16" /></a>
        </div>
        <button class="mobile-menu" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
          <X v-if="menuOpen" :size="23" /><Menu v-else :size="23" />
        </button>
      </div>
      <nav v-if="menuOpen" class="mobile-nav">
        <a @click="menuOpen = false" href="#services">Services</a>
        <a @click="menuOpen = false" href="#business">Business solutions</a>
        <a @click="menuOpen = false" href="#network">Our network</a>
        <a @click="menuOpen = false" href="#about">About us</a>
        <a @click="menuOpen = false" href="#quote">Get a quote</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <div class="hero-grid"></div>
        <div class="container hero-layout">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span> LOGISTICS WITHOUT LIMITS</div>
            <h1>Moving your world.<br /><span>Moving it forward.</span></h1>
            <p class="hero-lead">From the next street to the other side of the world, move your packages and business with confidence.</p>
            <div class="hero-buttons">
              <a class="button" href="#quote">Ship with us <ArrowRight :size="18" /></a>
              <a class="text-button" href="#services">Explore our services <ArrowUpRight :size="17" /></a>
            </div>
            <div class="hero-proof">
              <div class="proof-icon"><ShieldCheck :size="19" /></div>
              <div><strong>Built around reliability</strong><small>Clear communication at every step</small></div>
            </div>
          </div>
          <div class="hero-visual" aria-label="Illustration of a SwiftExpress delivery package">
            <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
            <div class="floating-tag tag-top"><span class="tag-icon"><Globe2 :size="17" /></span><span><b>Worldwide reach</b><small>One connected journey</small></span></div>
            <div class="parcel-scene">
              <div class="parcel-shadow"></div>
              <div class="parcel-box">
                <div class="box-top"></div><div class="box-front"><span class="box-logo">S<span>X</span></span><span class="box-label">SWIFTEXPRESS<br /><small>MOVING THE WORLD FORWARD</small></span></div><div class="box-side"></div>
              </div>
              <div class="route-line"><span></span><span></span><span></span></div>
              <div class="plane-badge"><Plane :size="22" /></div>
            </div>
            <div class="floating-tag tag-bottom"><span class="tag-icon orange"><Truck :size="18" /></span><span><b>Door to door</b><small>Convenience that travels</small></span></div>
            <div class="hero-coordinate">06° 27' N&nbsp; · &nbsp;03° 23' E</div>
          </div>
        </div>
        <div class="container hero-bottom"><span>DOMESTIC DELIVERY</span><i></i><span>INTERNATIONAL SHIPPING</span><i></i><span>BUSINESS LOGISTICS</span></div>
      </section>

      <section class="tracking-section">
        <div class="container tracking-card">
          <div class="tracking-intro"><div class="tracking-icon"><Package :size="22" /></div><div><h2>Track your shipment</h2><p>Know where your delivery is, every step of the way.</p></div></div>
          <form class="tracking-form" @submit.prevent="trackShipment">
            <label class="sr-only" for="tracking">Enter tracking number</label>
            <Search :size="19" />
            <input id="tracking" v-model="trackingNumber" placeholder="Enter your tracking number" />
            <button class="button" type="submit">Track package <ArrowRight :size="17" /></button>
          </form>
          <p v-if="trackingMessage" class="form-message">{{ trackingMessage }}</p>
        </div>
      </section>

      <section id="services" class="section services-section">
        <div class="container">
          <div class="section-heading"><div><div class="eyebrow dark-eyebrow">WHAT WE DO</div><h2>Delivery solutions<br />that move with you.</h2></div><p>Flexible shipping services designed around the way people and businesses send, receive and grow.</p></div>
          <div class="service-grid">
            <article class="service-card"><div class="service-icon"><Truck :size="24" /></div><div class="service-number">01 / DOMESTIC</div><h3>Domestic delivery</h3><p>Send parcels and documents across cities and regions with dependable local delivery solutions.</p><a href="#quote">Explore service <ArrowUpRight :size="16" /></a></article>
            <article class="service-card featured"><div class="service-icon"><Plane :size="24" /></div><div class="service-number">02 / INTERNATIONAL</div><h3>International shipping</h3><p>Connect with customers, family and partners across borders through coordinated shipping.</p><a href="#quote">Explore service <ArrowUpRight :size="16" /></a></article>
            <article class="service-card"><div class="service-icon"><Warehouse :size="24" /></div><div class="service-number">03 / BUSINESS</div><h3>Business logistics</h3><p>Practical shipping and fulfilment support for growing teams, retailers and enterprises.</p><a href="#business">Explore service <ArrowUpRight :size="16" /></a></article>
          </div>
        </div>
      </section>

      <section id="quote" class="quote-section">
        <div class="container quote-layout">
          <div class="quote-copy"><div class="eyebrow">LET'S GET IT MOVING</div><h2>Your next delivery<br />starts right here.</h2><p>Tell us a little about your shipment. Our online booking and rate service is being prepared.</p><div class="quote-points"><span><CheckCircle2 :size="17" /> Simple shipping process</span><span><CheckCircle2 :size="17" /> Domestic and global options</span><span><CheckCircle2 :size="17" /> Support when you need it</span></div></div>
          <form class="quote-form" @submit.prevent="requestQuote">
            <div class="form-head"><div><span class="form-kicker">SHIPPING ESTIMATE</span><h3>Plan your shipment</h3></div><span class="form-step">01 <i>/ 01</i></span></div>
            <label for="destination">Where are you shipping?</label>
            <div class="select-wrap"><MapPin :size="18" /><select id="destination" v-model="quoteDestination"><option value="domestic">Within my country</option><option value="international">To another country</option></select><ChevronDown :size="17" /></div>
            <label for="weight">Approximate package weight</label>
            <div class="weight-input"><input id="weight" v-model="quoteWeight" type="number" min="0.1" step="0.1" /><span>kg</span></div>
            <button class="button quote-submit" type="submit">Continue to quote <ArrowRight :size="18" /></button>
            <p v-if="quoteMessage" class="form-message">{{ quoteMessage }}</p>
            <p class="form-note"><ShieldCheck :size="14" /> Final rates depend on route, dimensions and service availability.</p>
          </form>
        </div>
      </section>

      <section id="business" class="section business-section">
        <div class="container business-layout">
          <div class="business-art"><div class="art-circle"></div><div class="art-card art-card-main"><BarChart3 :size="28" /><strong>One view.<br />More control.</strong><span>Business shipping workspace</span></div><div class="art-card art-card-small"><Boxes :size="21" /><span>Shipments<br /><b>Organised</b></span></div><div class="art-line"></div></div>
          <div class="business-copy"><div class="eyebrow dark-eyebrow">FOR GROWING BUSINESSES</div><h2>More than delivery.<br /><span>A better way to move business.</span></h2><p>Make shipping part of your advantage. SwiftExpress is being built to give business customers a simpler way to manage their deliveries and logistics.</p><div class="business-features"><div><CheckCircle2 :size="18" /><span><b>Shipment visibility</b><small>Keep your delivery activity organised.</small></span></div><div><CheckCircle2 :size="18" /><span><b>Designed to scale</b><small>Support for regular and growing shipping needs.</small></span></div><div><CheckCircle2 :size="18" /><span><b>Dedicated support</b><small>A clear point of contact for your business.</small></span></div></div><a class="button" href="mailto:hello@swiftexpress.com?subject=SwiftExpress%20Business%20Enquiry">Talk to our team <ArrowRight :size="17" /></a></div>
        </div>
      </section>

      <section id="network" class="network-section">
        <div class="container network-content"><div class="eyebrow">CONNECTED BY POSSIBILITY</div><h2>Local knowledge.<br /><span>Global ambition.</span></h2><p>We are building a connected delivery network designed to bring people, businesses and destinations closer together.</p><div class="network-pills"><span><Globe2 :size="16" /> International routes</span><span><MapPin :size="16" /> Local delivery partners</span><span><Zap :size="16" /> Smarter logistics</span></div></div>
        <div class="network-globe"><div class="globe-ring ring-a"></div><div class="globe-ring ring-b"></div><div class="globe-core"><Globe2 :size="150" :stroke-width="0.7" /></div><span class="globe-point point-a"></span><span class="globe-point point-b"></span><span class="globe-point point-c"></span></div>
      </section>

      <section id="about" class="section why-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">THE SWIFTEXPRESS DIFFERENCE</div><h2>Every shipment<br />deserves care.</h2></div><p>We believe delivery should feel straightforward, transparent and dependable, whether you are sending one parcel or managing shipments for a business.</p></div><div class="values-grid"><div><ShieldCheck :size="25" /><h3>Reliability first</h3><p>Thoughtful processes and clear updates at every stage.</p></div><div><Clock3 :size="25" /><h3>Time matters</h3><p>Delivery experiences designed around your schedule.</p></div><div><Headset :size="25" /><h3>Human support</h3><p>Helpful communication when you need an answer.</p></div><div><Globe2 :size="25" /><h3>Global outlook</h3><p>A connected approach to moving things across borders.</p></div></div></div></section>

      <section id="help" class="faq-section"><div class="container faq-layout"><div><div class="eyebrow dark-eyebrow">NEED TO KNOW</div><h2>Questions, answered.</h2><p>Here are a few things you may want to know about SwiftExpress.</p><a class="text-button" href="mailto:hello@swiftexpress.com">Contact support <ArrowUpRight :size="17" /></a></div><div class="faq-list"><article v-for="(faq, index) in faqs" :key="faq.q" class="faq-item"><button @click="activeFaq = activeFaq === index ? null : index"><span>{{ faq.q }}</span><span class="faq-toggle">{{ activeFaq === index ? '−' : '+' }}</span></button><p v-if="activeFaq === index">{{ faq.a }}</p></article></div></div></section>
    </main>

    <footer class="footer"><div class="container"><div class="footer-main"><div class="footer-brand"><a class="brand brand-light" href="#"><span class="brand-mark"><Package :size="22" /></span><span class="brand-name">Swift<span>Express</span></span></a><p>Moving the World Forward.</p><span class="footer-mission">A smarter journey for every delivery.</span></div><div class="footer-column"><b>Explore</b><a href="#services">Our services</a><a href="#business">Business solutions</a><a href="#network">Our network</a><a href="#about">About us</a></div><div class="footer-column"><b>Support</b><a href="#help">Frequently asked questions</a><a href="mailto:hello@swiftexpress.com">Contact support</a><a href="#quote">Get a quote</a></div><div class="footer-contact"><b>Let's talk logistics.</b><p>Have a question or a business enquiry? We'd be glad to hear from you.</p><a href="mailto:hello@swiftexpress.com">hello@swiftexpress.com <ArrowUpRight :size="15" /></a></div></div><div class="footer-bottom"><span>© {{ new Date().getFullYear() }} SwiftExpress. All rights reserved.</span><span>Moving the World Forward.</span></div></div></footer>
  </div>
</template>