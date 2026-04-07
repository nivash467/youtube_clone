export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yt: {
          red: '#FF0000',
          bg: '#0F0F0F',
          hover: '#272727',
          border: '#3F3F3F',
          text: '#F1F1F1',
          textSub: '#AAAAAA'
        }
      }
    },
  },
  plugins: [],
}
