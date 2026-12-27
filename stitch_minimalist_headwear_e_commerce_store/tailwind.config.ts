import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ivory: '#F8F5EF', sand: '#E8DFD0', taupe: '#B7A98F', olive: '#292820' }, fontFamily: { display: ['Playfair Display', 'serif'], body: ['DM Sans', 'sans-serif'] } } }, plugins: [] };
export default config;
