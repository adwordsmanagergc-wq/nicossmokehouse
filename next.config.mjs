/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Old per-area catering pages were near-duplicates (Google doorway risk).
  // Their content now lives on /catering-bali#areas.
  async redirects() {
    const areas = ["canggu", "seminyak", "berawa", "pererenan", "umalas", "legian", "sanur", "nusa-dua", "uluwatu"];
    return areas.map((a) => ({ source: `/catering-${a}`, destination: "/catering-bali", permanent: true }));
  },
  images: {
    // The placeholder artwork in /public/images is SVG. Real downloaded photos
    // (JPG/PNG) are optimised normally; SVGs are passed through safely.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // www <-> non-www canonicalisation is handled in Vercel → Settings → Domains.
  // Do NOT add a host redirect here too: combined with Vercel's own domain
  // redirect it creates an infinite loop (ERR_TOO_MANY_REDIRECTS).
};

export default nextConfig;
