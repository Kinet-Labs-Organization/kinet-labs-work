// Used only by `npm run build` (scripts/prerender.js) to write every page out as HTML.
import {renderToString} from "react-dom/server";
import App, {SITE_URL} from "./App.jsx";
import {pages} from "./pages/index.js";

export {pages, SITE_URL};
export const render = path => renderToString(<App path={path} />);
