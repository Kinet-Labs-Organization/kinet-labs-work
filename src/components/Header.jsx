const link = (path, current) => ({href: path, ...(path === current ? {"aria-current": "page"} : {})});

export default function Header({path}) {
  return (
    <header className="site">
      <div className="bar">
        <a className="brand" href="/"><img src="/assets/logo-navy.png" alt="Kinet Labs home" width="512" height="253" /></a>
        <button className="menu" type="button" aria-expanded="false">Menu</button>
        <nav className="main" aria-label="Main">
          <a {...link("/services", path)}>Services</a>
          <div className="drop">
            <a {...link("/products", path)}>Products</a>
            <button className="caret" type="button" aria-expanded="false" aria-label="Show products"></button>
            <div className="sub"><a {...link("/nudge-beat", path)}>Nudge Beat</a></div>
          </div>
          <a {...link("/pricing", path)}>Pricing</a>
          <a {...link("/about", path)}>About</a>
          <a {...link("/contact", path)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
