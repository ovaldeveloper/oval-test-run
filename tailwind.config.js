const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  mode: 'jit',
  purge: ['./src/**/*.{js,ts,jsx,tsx}', './pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: false,
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", ...defaultTheme.fontFamily.sans],
        mono: ["Raleway", ...defaultTheme.fontFamily.mono],
        brice: ['Brice', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        "sm-15": "0.9375rem", //15px
      },
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        default: "var(--color-default)",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
