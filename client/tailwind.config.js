/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Blueprint navy and brand blue over a quiet issue tracker layout, red only for overdue and deleting
      colors: {
        paper: { DEFAULT: '#F5F7FB', dark: '#0B2350' },
        sheet: { DEFAULT: '#FFFFFF', dark: '#11306A' },
        ink: { DEFAULT: '#0F2347', soft: '#44546F' },
        rack: { DEFAULT: '#EDF1F7', dark: '#0E2A5E' },
        strip: { dark: '#11306A' },
        rule: { DEFAULT: '#D6DEEA', dark: '#2D518E' },
        muted: { DEFAULT: '#5E6C84', dark: '#9DB4DA' },
        signal: { DEFAULT: '#246FE0', deep: '#174a96', dark: '#1D4ED8', light: '#67acfa' },
        alert: { DEFAULT: '#D3352B', light: '#FF8A80' },
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { DEFAULT: '3px' },
      boxShadow: {
        card: '0 1px 1px rgba(15,35,71,.16), 0 0 1px rgba(15,35,71,.30)',
        raised: '0 8px 16px -4px rgba(15,35,71,.20), 0 0 1px rgba(15,35,71,.30)',
        overlay: '0 20px 32px -8px rgba(15,35,71,.30), 0 0 1px rgba(15,35,71,.30)',
      },
    },
  },
  plugins: [],
}
