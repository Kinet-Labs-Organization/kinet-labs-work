import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

// Built files go in /static with a content hash in their names, so browsers can cache them for a year
// (see vercel.json). Files in public/ keep their names and are revalidated on each visit.
export default defineConfig({plugins: [react()], build: {assetsDir: "static"}});
