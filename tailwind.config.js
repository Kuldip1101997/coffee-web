/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'custom-yellow': '#FACE8D',
        'custom-darkBlack': '#081212',
        'custom-black': '#111',
        'custom-darkgray': '#2A2A2A',
        'custom-darkBlk': '#16192C',
        'custom-lightBlack': '#425466'
      },
      // fontFamily: {
      //   bitterRose: "BtterRose",
      // },
    },
  },
  plugins: [],
}
