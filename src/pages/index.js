// Page content lives in the .html files next to this one. Edit them to change wording.
import p_index from './index.html?raw';
import p_services from './services.html?raw';
import p_products from './products.html?raw';
import p_nudge_beat from './nudge-beat.html?raw';
import p_pricing from './pricing.html?raw';
import p_about from './about.html?raw';
import p_contact from './contact.html?raw';
import p_support from './support.html?raw';
import p_privacy from './privacy.html?raw';
import p_terms from './terms.html?raw';
import p_refund from './refund.html?raw';
import p_delivery from './delivery.html?raw';
import p_cookies from './cookies.html?raw';
import p_data_deletion from './data-deletion.html?raw';
import p_404 from './404.html?raw';
export const pages = {
  "/": {title: "Kinet Labs | Apps, websites and AI for business", description: "Kinet Labs builds web, iOS and Android apps, websites, AI agents, chatbots and SaaS products for businesses worldwide.", html: p_index},
  "/services": {title: "Services | Kinet Labs", description: "App development, websites, AI agents, AI integration, chatbots, SaaS products and digital support.", html: p_services},
  "/products": {title: "Products | Kinet Labs", description: "Apps made by Kinet Labs, starting with Nudge Beat.", html: p_products},
  "/nudge-beat": {title: "Nudge Beat | Kinet Labs", description: "Viewers scan a QR code in a creator's video to subscribe, like or comment in a few taps.", html: p_nudge_beat},
  "/pricing": {title: "Pricing | Kinet Labs", description: "Project, care plan and hourly pricing for Kinet Labs services.", html: p_pricing},
  "/about": {title: "About | Kinet Labs", description: "Kinet Labs is the brand of Kinet Labs Work, a software and AI studio.", html: p_about},
  "/contact": {title: "Contact | Kinet Labs", description: "Contact Kinet Labs about a project, support or Nudge Beat.", html: p_contact},
  "/support": {title: "Support | Kinet Labs", description: "Help with Kinet Labs services, billing and Nudge Beat.", html: p_support},
  "/privacy": {title: "Privacy policy | Kinet Labs", description: "How Kinet Labs Work collects, uses and protects personal data.", html: p_privacy},
  "/terms": {title: "Terms and conditions | Kinet Labs", description: "Terms for using the Kinet Labs website, services and products.", html: p_terms},
  "/refund": {title: "Refund and cancellation policy | Kinet Labs", description: "When Kinet Labs payments can be cancelled or refunded.", html: p_refund},
  "/delivery": {title: "Shipping and delivery policy | Kinet Labs", description: "How Kinet Labs delivers services and digital products.", html: p_delivery},
  "/cookies": {title: "Cookie policy | Kinet Labs", description: "This website does not set advertising or analytics cookies.", html: p_cookies},
  "/data-deletion": {title: "Delete your data | Kinet Labs", description: "How to ask Kinet Labs to delete your account or personal data.", html: p_data_deletion},
  "/404": {title: "Page not found | Kinet Labs", description: "Page not found.", html: p_404},
};
