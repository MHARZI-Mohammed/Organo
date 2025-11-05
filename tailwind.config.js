module.exports = {
  // Tailwind content paths (scan these for class names)
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}',
    './public/**/*.{html,js,json}'
  ],

  // Use class-based dark mode for predictable control in apps
  darkMode: 'class', // recommended: 'class' or 'media'

  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif']
      },
      colors: {
        // keep your brand green and gray tokens
        green: {
          DEFAULT: '#71B214'
        },
        gray: {
          600: '#606060'
        }
      },
      spacing: {
        13: '3.25rem'
      },
      boxShadow: {
        primary: '0px 9.9px 21.6px rgba(136, 202, 41, 0.41)'
      }
    }
  },

  // `variants` is kept for backwards-compat but not required in Tailwind v3+
  variants: {
    extend: {}
  },

  // Add plugins here if you install them, e.g. @tailwindcss/forms
  plugins: []
}
