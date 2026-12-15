import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  // Off during migration so Tailwind's reset doesn't fight your old style.css / Bootstrap.
  // Delete this line once Bootstrap and the legacy CSS are gone.
  corePlugins: { preflight: false },
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;