/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens
        'text-title': '#1F2329',
        'text-caption': '#646A73',
        'text-placeholder': '#8F959E',
        'text-link-normal': '#1456F0',
        'text-link-hover': '#336DF4',
        'bg-body': '#FFFFFF',
        'bg-body-overlay': '#F5F6F7',
        'neutral-300': '#DEE0E3',
        'warning-350': '#FF811A',
        'primary-fill-default': '#1456F0',
        'primary-on-fill': '#FFFFFF',
        'primary-50': '#F0F4FF',
        'info-400': '#5083FB',
        'tag-orange-bg': '#FF811A',
        'tag-orange-text': '#C25705',
        'icon-n2': '#646A73',
        'line-border-card': '#DEE0E3',
      },
      fontFamily: {
        'pingfang': ['"PingFang SC"', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      fontSize: {
        'title-2': ['20px', '30px'], // size: 20, lineHeight: 30
        'title-3': ['18px', '28px'], // size: 18, lineHeight: 28
        'title-5': ['16px', '24px'], // size: 16, lineHeight: 24
        'body-2': ['12px', '20px'], // size: 12, lineHeight: 20
        'caption-1': ['10px', '16px'], // size: 10, lineHeight: 16
        'number-large': ['30px', 'normal'],
      },
      fontWeight: {
        'medium': 500,
        'regular': 400,
        'bold': 600,
      },
      borderRadius: {
        's': '4px',
        'm': '6px',
        'xl': '10px',
      },
      boxShadow: {
        'dialog': '0px 8px 36px 0px rgba(31, 35, 41, 0.16)',
      },
    },
  },
  plugins: [],
}