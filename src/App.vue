<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowRight, ArrowUpRight, Package, Globe2, Truck, Clock3, ShieldCheck,
  MapPin, Menu, X, ChevronDown, CircleHelp, Plane, Warehouse, Headset,
  Search, MoveRight, CheckCircle2, Boxes, Zap, BarChart3
} from 'lucide-vue-next'

const menuOpen = ref(false)
const currentPage = ref((window.location.hash.replace('#/', '') || 'home').split('?')[0])
const pageItems = [
  { id: 'home', label: 'Home' },
  { id: 'tracking', label: 'Track shipment' },
  { id: 'services', label: 'Services' },
  { id: 'quote', label: 'Get a quote' },
  { id: 'business', label: 'Business solutions' },
  { id: 'network', label: 'Our network' },
  { id: 'about', label: 'About us' },
  { id: 'help', label: 'Help centre' },
  { id: 'contact', label: 'Contact' },
]
function syncPage() {
  const page = window.location.hash.replace('#/', '').split('?')[0] || 'home'
  currentPage.value = pageItems.some(item => item.id === page) ? page : 'home'
  menuOpen.value = false
}
window.addEventListener('hashchange', syncPage)
function navigate(page: string) {
  window.location.hash = '/' + page
  currentPage.value = page
  menuOpen.value = false
  window.scrollTo({ top: 0, behavior: 'instant' })
}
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
    <aside class="sidebar">
      <a class="brand sidebar-brand" href="#/home" aria-label="SwiftExpress home">
        <span class="brand-mark"><Package :size="22" :stroke-width="2.5" /></span>
        <span class="brand-name">Swift<span>Express</span></span>
      </a>
      <div class="sidebar-label">WORKSPACE</div>
      <nav class="sidebar-nav">
        <a v-for="item in pageItems" :key="item.id" :href="'#/' + item.id" :class="{ active: currentPage === item.id }" @click="navigate(item.id)">
          <component :is="{ home: Package, tracking: Search, services: Boxes, quote: ArrowUpRight, business: BarChart3, network: Globe2, about: ShieldCheck, help: CircleHelp, contact: Headset }[item.id]" :size="18" />
          <span>{{ item.label }}</span>
        </a>
      </nav>
      <div class="sidebar-bottom">
        <div class="sidebar-promise"><ShieldCheck :size="18" /><span><b>Moving the World Forward.</b><small>Logistics without limits.</small></span></div>
        <a class="sidebar-contact" href="mailto:hello@swiftexpress.com">Contact SwiftExpress <ArrowUpRight :size="15" /></a>
      </div>
      <button class="mobile-menu sidebar-mobile-toggle" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
        <X v-if="menuOpen" :size="22" /><Menu v-else :size="22" />
      </button>
    </aside>
    <div v-if="menuOpen" class="mobile-sidebar-backdrop" @click="menuOpen = false"></div>

    <main>
      <section v-if="currentPage === 'home'" class="hero">
        <div class="hero-grid"></div>
        <div class="container hero-layout">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span> LOGISTICS WITHOUT LIMITS</div>
            <h1>Moving your world.<br /><span>Moving it forward.</span></h1>
            <p class="hero-lead">From the next street to the other side of the world, move your packages and business with confidence.</p>
            <div class="hero-buttons">
              <a class="button" href="#/quote">Ship with us <ArrowRight :size="18" /></a>
              <a class="text-button" href="#/services">Explore our services <ArrowUpRight :size="17" /></a>
            </div>
            <div class="hero-proof">
              <div class="proof-icon"><ShieldCheck :size="19" /></div>
              <div><strong>Built around reliability</strong><small>Clear communication at every step</small></div>
            </div>
          </div>
          <div class="hero-visual hero-photo">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85" alt="Modern logistics warehouse with parcels ready for delivery" />
            <div class="photo-caption"><span class="caption-dot"></span><span><b>Moving the world forward</b><small>From local deliveries to global logistics</small></span></div>
          </div>
        </div>
        <div class="container hero-bottom"><span>DOMESTIC DELIVERY</span><i></i><span>INTERNATIONAL SHIPPING</span><i></i><span>BUSINESS LOGISTICS</span></div>
      </section>

      <section v-if="currentPage === 'tracking'" class="tracking-section">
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

      <section v-if="currentPage === 'services'" id="services" class="section services-section">
        <div class="container">
          <div class="section-heading"><div><div class="eyebrow dark-eyebrow">WHAT WE DO</div><h2>Delivery solutions<br />that move with you.</h2></div><p>Flexible shipping services designed around the way people and businesses send, receive and grow.</p></div>
          <div class="service-grid">
            <article class="service-card photo-service"><img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=85" alt="Courier delivery van on the road" /><div class="service-card-copy"><h3>Domestic delivery</h3><p>Send parcels and documents across cities and regions with dependable local delivery solutions.</p><a href="#/quote">Explore service <ArrowUpRight :size="16" /></a></div></article>
            <article class="service-card photo-service featured"><img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85" alt="Passenger aircraft flying above the clouds" /><div class="service-card-copy"><h3>International shipping</h3><p>Connect with customers, family and partners across borders through coordinated shipping.</p><a href="#/quote">Explore service <ArrowUpRight :size="16" /></a></div></article>
            <article class="service-card photo-service"><img src="https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=900&q=85" alt="Organised parcels in a distribution warehouse" /><div class="service-card-copy"><h3>Business logistics</h3><p>Practical shipping and fulfilment support for growing teams, retailers and enterprises.</p><a href="#/business">Explore service <ArrowUpRight :size="16" /></a></div></article>
          </div>
        </div>
      </section>

      <section v-if="currentPage === 'quote'" id="quote" class="quote-section page-section">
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

      <section v-if="currentPage === 'business'" id="business" class="section business-section">
        <div class="container business-layout">
          <div class="business-art business-photo"><img src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=1200&q=85" alt="Delivery truck transporting packages" /><div class="business-photo-label"><b>Logistics that works harder</b><span>Built around the needs of growing businesses</span></div></div>
          <div class="business-copy"><div class="eyebrow dark-eyebrow">FOR GROWING BUSINESSES</div><h2>More than delivery.<br /><span>A better way to move business.</span></h2><p>Make shipping part of your advantage. SwiftExpress is being built to give business customers a simpler way to manage their deliveries and logistics.</p><div class="business-features"><div><CheckCircle2 :size="18" /><span><b>Shipment visibility</b><small>Keep your delivery activity organised.</small></span></div><div><CheckCircle2 :size="18" /><span><b>Designed to scale</b><small>Support for regular and growing shipping needs.</small></span></div><div><CheckCircle2 :size="18" /><span><b>Dedicated support</b><small>A clear point of contact for your business.</small></span></div></div><a class="button" href="mailto:hello@swiftexpress.com?subject=SwiftExpress%20Business%20Enquiry">Talk to our team <ArrowRight :size="17" /></a></div>
        </div>
      </section>

      <section v-if="currentPage === 'network'" id="network" class="network-section">
        <div class="container network-content"><div class="eyebrow">CONNECTED BY POSSIBILITY</div><h2>Local knowledge.<br /><span>Global ambition.</span></h2><p>We are building a connected delivery network designed to bring people, businesses and destinations closer together.</p><div class="network-pills"><span><Globe2 :size="16" /> International routes</span><span><MapPin :size="16" /> Local delivery partners</span><span><Zap :size="16" /> Smarter logistics</span></div></div>
        <div class="network-globe network-photo"><img src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85" alt="Cargo containers at an international shipping port" /></div>
      </section>

      <section v-if="currentPage === 'about'" id="about" class="section why-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">THE SWIFTEXPRESS DIFFERENCE</div><h2>Every shipment<br />deserves care.</h2></div><p>We believe delivery should feel straightforward, transparent and dependable, whether you are sending one parcel or managing shipments for a business.</p></div><div class="values-grid"><div><ShieldCheck :size="25" /><h3>Reliability first</h3><p>Thoughtful processes and clear updates at every stage.</p></div><div><Clock3 :size="25" /><h3>Time matters</h3><p>Delivery experiences designed around your schedule.</p></div><div><Headset :size="25" /><h3>Human support</h3><p>Helpful communication when you need an answer.</p></div><div><Globe2 :size="25" /><h3>Global outlook</h3><p>A connected approach to moving things across borders.</p></div></div></div></section>

      <section v-if="currentPage === 'help'" id="help" class="faq-section"><div class="container faq-layout"><div><div class="eyebrow dark-eyebrow">NEED TO KNOW</div><h2>Questions, answered.</h2><p>Here are a few things you may want to know about SwiftExpress.</p><a class="text-button" href="mailto:hello@swiftexpress.com">Contact support <ArrowUpRight :size="17" /></a></div><div class="faq-list"><article v-for="(faq, index) in faqs" :key="faq.q" class="faq-item"><button @click="activeFaq = activeFaq === index ? null : index"><span>{{ faq.q }}</span><span class="faq-toggle">{{ activeFaq === index ? '−' : '+' }}</span></button><p v-if="activeFaq === index">{{ faq.a }}</p></article></div></div></section>

      <section v-if="currentPage === 'contact'" class="section contact-page">
        <div class="container contact-layout">
          <div>
            <div class="eyebrow dark-eyebrow">GET IN TOUCH</div>
            <h2>We're here to help<br />move things forward.</h2>
            <p>Questions about a shipment, business logistics or working with SwiftExpress? Send our team a message.</p>
          </div>
          <div class="contact-card">
            <div class="contact-card-icon"><Headset :size="24" /></div>
            <span class="form-kicker">CONTACT OUR TEAM</span>
            <h3>Let's talk logistics.</h3>
            <p>Reach us by email and tell us how we can help. Our contact channel is being prepared for customer enquiries.</p>
            <a class="button" href="mailto:hello@swiftexpress.com?subject=SwiftExpress%20Enquiry">Email SwiftExpress <ArrowUpRight :size="17" /></a>
            <div class="contact-email">hello@swiftexpress.com</div>
          </div>
        </div>
      </section>

      <section v-if="currentPage === 'home'" class="section detail-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">A CLEARER SHIPPING EXPERIENCE</div><h2>From the first mile<br />to the final doorstep.</h2></div><p>Shipping involves more than moving a parcel. It takes coordination, careful handling and useful information at every stage. SwiftExpress is being developed around that complete journey.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Prepare with confidence</h3><p>Understand collection and delivery addresses, package size, weight, handling needs and destination requirements before sending.</p></article><article class="detail-card"><span>02</span><h3>Move with visibility</h3><p>A well-managed delivery journey should make it easier to understand what has happened, what is happening next and when action may be needed.</p></article><article class="detail-card"><span>03</span><h3>Deliver with care</h3><p>Clear handovers, responsible handling and accessible support help create a dependable experience for senders and recipients.</p></article></div></div></section>
      <section v-if="currentPage === 'home'" class="section soft-section"><div class="container split-detail"><div><div class="eyebrow dark-eyebrow">HOW IT SHOULD WORK</div><h2>A simple journey.<br />Thoughtful at every step.</h2><p>Our planned customer journey brings the key parts of shipping together, from preparing a parcel to following its progress and getting help when needed.</p><a class="button" href="#/tracking">Explore shipment tracking <ArrowRight :size="17" /></a></div><div class="steps-list"><div><b>01</b><span><strong>Tell us what is moving</strong><small>Share parcel details and where it needs to go.</small></span></div><div><b>02</b><span><strong>Choose a suitable service</strong><small>Review route, service and delivery options.</small></span></div><div><b>03</b><span><strong>Follow the journey</strong><small>Use shipment updates to stay informed.</small></span></div><div><b>04</b><span><strong>Get support when needed</strong><small>Contact the team if a detail needs attention.</small></span></div></div></div></section>
      <section v-if="currentPage === 'tracking'" class="section detail-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">UNDERSTANDING YOUR DELIVERY</div><h2>What shipment tracking<br />should tell you.</h2></div><p>Tracking should give senders and recipients a clearer view of a parcel's progress. Live carrier events are not connected yet, so this page does not display real shipment status.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Shipment received</h3><p>Confirmation that the parcel has entered the delivery process and its details have been recorded.</p></article><article class="detail-card"><span>02</span><h3>In transit</h3><p>Updates can show when a parcel moves between facilities or through a delivery partner's network.</p></article><article class="detail-card"><span>03</span><h3>Delivery completed</h3><p>A final delivery event should confirm completion and provide a delivery record where available.</p></article></div><div class="info-banner"><ShieldCheck :size="22" /><p><b>About this tracking page</b><br />The tracking form is currently a front-end placeholder. It needs a carrier or logistics backend before it can retrieve real shipment events.</p></div></div></section>
      <section v-if="currentPage === 'services'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">CHOOSE THE RIGHT APPROACH</div><h2>Shipping shaped around<br />what you need to move.</h2></div><p>Different deliveries have different requirements. Our service plan is to make those needs clear before a shipment is booked.</p></div><div class="detail-grid three"><article class="detail-card"><span><Truck :size="21" /></span><h3>Door-to-door delivery</h3><p>Collection and delivery coordination for parcels moving between homes, offices and business locations.</p><ul><li>Collection details</li><li>Recipient information</li><li>Delivery confirmation</li></ul></article><article class="detail-card"><span><Plane :size="21" /></span><h3>Cross-border shipping</h3><p>International movements require route planning and attention to destination-specific customs and documentation.</p><ul><li>Destination checks</li><li>Documentation guidance</li><li>Customs considerations</li></ul></article><article class="detail-card"><span><Warehouse :size="21" /></span><h3>Fulfilment support</h3><p>For businesses that ship regularly, fulfilment support can help organise inventory movement and dispatch activity.</p><ul><li>Repeat workflows</li><li>Dispatch coordination</li><li>Operational reporting</li></ul></article></div></div></section>
      <section v-if="currentPage === 'quote'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">BEFORE YOU REQUEST A RATE</div><h2>Help us understand<br />your shipment.</h2></div><p>A useful shipping estimate depends on more than weight. These details help determine route, handling and service requirements.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Collection and destination</h3><p>Pickup and delivery locations help establish whether a shipment is domestic or international and which routes may be suitable.</p></article><article class="detail-card"><span>02</span><h3>Size and weight</h3><p>Package dimensions and actual weight can affect transport capacity, handling and the final shipping price.</p></article><article class="detail-card"><span>03</span><h3>Contents and timing</h3><p>Item type, special handling needs and preferred timing may affect service availability and documentation.</p></article></div><div class="info-banner"><CircleHelp :size="22" /><p><b>No live rates are being quoted yet.</b><br />The estimate form is a prototype. Pricing, availability and booking confirmation must be connected to an operational system.</p></div></div></section>
      <section v-if="currentPage === 'business'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">BUILT FOR BUSINESS OPERATIONS</div><h2>Keep every shipment<br />part of the bigger picture.</h2></div><p>Business shipping should help teams spend less time chasing parcel details and more time serving customers. Planned tools focus on repeatable, organised workflows.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Central shipment view</h3><p>Bring shipment references, destinations, delivery progress and exceptions into one organised workspace.</p></article><article class="detail-card"><span>02</span><h3>Repeat shipping</h3><p>Support recurring dispatch needs with saved sender and recipient details and a consistent booking process.</p></article><article class="detail-card"><span>03</span><h3>Operational insight</h3><p>Give teams a clearer picture of shipment volumes, delivery outcomes and issues that may need follow-up.</p></article></div><div class="business-note"><h3>For retailers, teams and growing enterprises</h3><p>Whether you send a few parcels each week or coordinate deliveries every day, the aim is to build a service that adapts as your operation grows.</p><a class="text-button" href="mailto:hello@swiftexpress.com?subject=Business%20shipping%20enquiry">Discuss business shipping <ArrowUpRight :size="17" /></a></div></div></section>
      <section v-if="currentPage === 'network'" class="section detail-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">HOW A CONNECTED NETWORK WORKS</div><h2>Local delivery.<br />Coordinated movement.</h2></div><p>A dependable network combines local knowledge with consistent operating standards. SwiftExpress is being planned as a hybrid network of owned operations and qualified delivery partners.</p></div><div class="detail-grid three"><article class="detail-card"><span><MapPin :size="21" /></span><h3>Local collection</h3><p>Local teams and partners can coordinate pickup, understand delivery areas and communicate practical route information.</p></article><article class="detail-card"><span><Boxes :size="21" /></span><h3>Transfer and handling</h3><p>Parcel identification, handover records and handling procedures help shipments move between stages.</p></article><article class="detail-card"><span><Globe2 :size="21" /></span><h3>Destination delivery</h3><p>Destination partners can support final delivery while working to shared service and communication expectations.</p></article></div><div class="info-banner"><ShieldCheck :size="22" /><p><b>Network availability will be confirmed by route.</b><br />This page describes the intended operating model. It does not claim every city or international destination is currently served.</p></div></div></section>
      <section v-if="currentPage === 'about'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">OUR PURPOSE</div><h2>Make moving things<br />feel less complicated.</h2></div><p>SwiftExpress is being developed with a straightforward ambition: make shipping easier to understand, easier to manage and more dependable for the people who rely on it.</p></div><div class="mission-panel"><div><span class="form-kicker">OUR MISSION</span><h3>Move every shipment with clarity, care and accountability.</h3></div><p>That means communicating clearly, treating parcels responsibly, building useful technology and working with delivery partners who understand the customer experience.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Clarity</h3><p>Make service information, shipment requirements and delivery updates easier to understand.</p></article><article class="detail-card"><span>02</span><h3>Responsibility</h3><p>Build processes that value careful handling, accurate records and accountable handovers.</p></article><article class="detail-card"><span>03</span><h3>Continuous improvement</h3><p>Use customer feedback and operational learning to improve the delivery experience over time.</p></article></div></div></section>
      <section v-if="currentPage === 'help'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">BEFORE YOU CONTACT US</div><h2>A few helpful things<br />to have ready.</h2></div><p>Sharing the right details helps a support team understand the issue and respond more efficiently.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Your tracking reference</h3><p>If your question relates to a shipment, keep the tracking reference available so the team can identify the correct parcel.</p></article><article class="detail-card"><span>02</span><h3>Clear shipment details</h3><p>Include sender and recipient locations, booking date and a short explanation of what you need help with.</p></article><article class="detail-card"><span>03</span><h3>Supporting information</h3><p>For a delivery concern, explain what happened and include relevant photos or documents if the support channel allows them.</p></article></div><div class="info-banner"><Headset :size="22" /><p><b>Support channel status</b><br />The email address shown on this prototype has not been verified as an active customer support inbox. Confirm the company's domain and mailbox before publishing it.</p></div></div></section>
      <section v-if="currentPage === 'contact'" class="section soft-section"><div class="container"><div class="section-heading"><div><div class="eyebrow dark-eyebrow">WHAT TO INCLUDE IN YOUR MESSAGE</div><h2>Let's make your enquiry<br />easy to understand.</h2></div><p>A little context helps the right person understand your request and what kind of response you need.</p></div><div class="detail-grid three"><article class="detail-card"><span>01</span><h3>Shipment enquiry</h3><p>Include your tracking reference, collection and delivery locations, and the update or assistance you are looking for.</p></article><article class="detail-card"><span>02</span><h3>Business enquiry</h3><p>Tell us what your organisation sends, the locations you serve and how frequently you need deliveries.</p></article><article class="detail-card"><span>03</span><h3>Partnership enquiry</h3><p>Share your operating locations, delivery capabilities and the best way to discuss a potential logistics partnership.</p></article></div></div></section>
    </main>

    <footer class="footer"><div class="container"><div class="footer-main"><div class="footer-brand"><a class="brand brand-light" href="#/home"><span class="brand-mark"><Package :size="22" /></span><span class="brand-name">Swift<span>Express</span></span></a><p>Moving the World Forward.</p><span class="footer-mission">A smarter journey for every delivery.</span></div><div class="footer-column"><b>Explore</b><a href="#/services">Our services</a><a href="#/business">Business solutions</a><a href="#/network">Our network</a><a href="#/about">About us</a></div><div class="footer-column"><b>Support</b><a href="#/help">Frequently asked questions</a><a href="mailto:hello@swiftexpress.com">Contact support</a><a href="#/quote">Get a quote</a></div><div class="footer-contact"><b>Let's talk logistics.</b><p>Have a question or a business enquiry? We'd be glad to hear from you.</p><a href="mailto:hello@swiftexpress.com">hello@swiftexpress.com <ArrowUpRight :size="15" /></a></div></div><div class="footer-bottom"><span>© {{ new Date().getFullYear() }} SwiftExpress. All rights reserved.</span><span>Moving the World Forward.</span></div></div></footer>
  </div>
</template>