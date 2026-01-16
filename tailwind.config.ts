import type { Config } from 'tailwindcss';

// Couleurs directement définies (référence: styles/design-tokens.ts)
const colors = {
  primary: {
    50: '#e6f1ff',
    100: '#b3d7ff',
    200: '#80bdff',
    300: '#4da3ff',
    400: '#1a89ff',
    500: '#0056b3',
    600: '#004494',
    700: '#003275',
    800: '#002056',
    900: '#001037',
  },
  secondary: {
    50: '#e0f7fa',
    100: '#b3ebf2',
    200: '#80deea',
    300: '#4dd1e1',
    400: '#26c6da',
    500: '#00acc1',
    600: '#0097a7',
    700: '#00838f',
    800: '#006064',
    900: '#004d56',
  },
  accent: {
    50: '#fffef0',
    100: '#fffbcc',
    200: '#fff8a8',
    300: '#fff584',
    400: '#fff260',
    500: '#ffd700',
    600: '#e6c200',
    700: '#ccad00',
    800: '#b39900',
    900: '#998400',
  },
  neutral: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
  },
};

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        accent: colors.accent,
        neutral: colors.neutral,
        success: '#10b981',
        warning: '#fbbf24',
        error: '#ef4444',
        info: '#3b82f6',
      },
      backgroundImage: {
        'gradient-solar': 'linear-gradient(135deg, #ffd700 0%, #00acc1 100%)',
        'gradient-ocean': 'linear-gradient(135deg, #00acc1 0%, #0056b3 100%)',
        'gradient-sky': 'linear-gradient(180deg, #e6f1ff 0%, #b3d7ff 100%)',
      },
    },
  },
  plugins: [],
};

export default config;