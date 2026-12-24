import {useEffect} from "react";
import {pages} from "./pages/index.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

export const SITE_URL = "https://www.kinetlabswork.com";

// "/services", "/services/" and the old "/services.html" all open the Services page
const here = () => {
  const p = location.pathname.replace(/\.html$/, "").replace(/\/+$/, "");
  return p === "/index" ? "" : p;
};

function put(tag, attrs, value) {
  const [[k, v]] = Object.entries(attrs);
  let el = document.head.querySelector(`${tag}[${k}="${v}"]`);
  if (!el) { el = document.createElement(tag); el.setAttribute(k, v); document.head.append(el); }
  el.setAttribute(tag === "link" ? "href" : "content", value);
}

// The build passes the path in when it writes each page to HTML; the browser reads it from the address.
export default function App({path: given}) {
  const path = given || here() || "/";
  const page = pages[path] || pages["/404"];
  const known = Boolean(pages[path]);

  useEffect(() => {
    document.title = page.title;
    const url = SITE_URL + (path === "/" ? "/" : path);
    put("meta", {name: "description"}, page.description);
    put("meta", {property: "og:title"}, page.title);
    put("meta", {property: "og:description"}, page.description);
    put("meta", {property: "og:url"}, url);
    if (known) put("link", {rel: "canonical"}, url);
    else put("meta", {name: "robots"}, "noindex");
  }, [path]);

  // The scroll animations and the settings script need the page on screen first.
  // Pages open with a normal browser load, so they start once.
  useEffect(() => {
    import("./legacy/app.js").then(() => import("./legacy/fx.js"));
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true"></div>
      <Header path={path} />
      <main id="main" dangerouslySetInnerHTML={{__html: page.html}} />
      <Footer />
    </>
  );
}
