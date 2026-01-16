export const colors = {
    // Couleur principale : Bleu marine du logo (texte ECOSOLAR)
    primary: {
      50: '#e6f1ff',
      100: '#b3d7ff',
      200: '#80bdff',
      300: '#4da3ff',
      400: '#1a89ff',
      500: '#0056b3', // Bleu marine principal du logo
      600: '#004494',
      700: '#003275',
      800: '#002056',
      900: '#001037',
    },
    
    // Couleur secondaire : Cyan des pétales claires
    secondary: {
      50: '#e0f7fa',
      100: '#b3ebf2',
      200: '#80deea',
      300: '#4dd1e1',
      400: '#26c6da',
      500: '#00acc1', // Cyan vif des pétales
      600: '#0097a7',
      700: '#00838f',
      800: '#006064',
      900: '#004d56',
    },
    
    // Accent solaire : Jaune doré des rayons
    accent: {
      50: '#fffef0',
      100: '#fffbcc',
      200: '#fff8a8',
      300: '#fff584',
      400: '#fff260',
      500: '#ffd700', // Jaune doré solaire
      600: '#e6c200',
      700: '#ccad00',
      800: '#b39900',
      900: '#998400',
    },
    
    // Neutres pour UI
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
    
    // Status colors (conservés mais harmonisés)
    success: '#10b981',  // Vert éco
    warning: '#fbbf24',  // Jaune attention
    error: '#ef4444',    // Rouge erreur
    info: '#3b82f6',     // Bleu info
  } as const;
  
  export const spacing = {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
  } as const;
  
  export const borderRadius = {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  } as const;
  
  export const shadows = {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  } as const;
  
  // Gradients inspirés du logo
  export const gradients = {
    solar: 'linear-gradient(135deg, #ffd700 0%, #00acc1 100%)', // Jaune → Cyan
    ocean: 'linear-gradient(135deg, #00acc1 0%, #0056b3 100%)', // Cyan → Marine
    sky: 'linear-gradient(180deg, #e6f1ff 0%, #b3d7ff 100%)',   // Dégradé ciel
  } as const;