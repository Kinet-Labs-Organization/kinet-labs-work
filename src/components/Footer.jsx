// Email, phone and social links are filled in from public/config.js by the settings script.
export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="cols">
          <div>
            <img src="/assets/logo-white.png" alt="Kinet Labs" width="512" height="253" />
            <p>
              <a data-cfg-href="email" href="mailto:team@kinetlabswork.com"><span data-cfg="email">team@kinetlabswork.com</span></a><br />
              <a data-cfg-href="phone" href="tel:+916290061251"><span data-cfg="phone">+91 6290061251</span></a>
            </p>
            <div className="social">
              <a data-cfg-href="instagram" href="https://www.instagram.com/kinetlabswork/?hl=en" target="_blank" rel="noopener">Instagram</a>
              <a data-cfg-href="facebook" href="https://www.facebook.com/kinetlabswork/" target="_blank" rel="noopener">Facebook</a>
              <a data-cfg-href="linkedin" href="https://www.linkedin.com/company/kinet-labs-works" target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
          <div><h2>Company</h2><ul>
            <li><a href="/about">About</a></li><li><a href="/services">Services</a></li><li><a href="/products">Products</a></li>
            <li><a href="/nudge-beat">Nudge Beat</a></li><li><a href="/pricing">Pricing</a></li>
          </ul></div>
          <div><h2>Help</h2><ul>
            <li><a href="/contact">Contact</a></li><li><a href="/support">Support</a></li><li><a href="/delivery">Delivery</a></li>
            <li><a href="/data-deletion">Delete your data</a></li>
          </ul></div>
          <div><h2>Legal</h2><ul>
            <li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li>
            <li><a href="/refund">Refunds and cancellation</a></li><li><a href="/cookies">Cookies</a></li>
          </ul></div>
        </div>
        <div className="legal">© 2026 Kinet Labs Work. All rights reserved. Kinet Labs is a brand name of Kinet Labs Work</div>
      </div>
      <div className="giant" aria-hidden="true">kinet labs</div>
    </footer>
  );
}
