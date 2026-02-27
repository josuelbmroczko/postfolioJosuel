const theme = {
  colors: {
    primary: '#00f2ff',
    secondary: '#7000ff',
    bg: '#0a0a0f',
    bgCard: 'rgba(255, 255, 255, 0.04)',
    glass: 'rgba(255, 255, 255, 0.05)',
    glassBorder: 'rgba(255, 255, 255, 0.08)',
    text: '#e0e0e0',
    textMuted: '#888',
    white: '#ffffff',
  },
  gradients: {
    neon: 'linear-gradient(135deg, #00f2ff, #7000ff)',
    bg: 'linear-gradient(160deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)',
    card: 'linear-gradient(135deg, rgba(0,242,255,0.08), rgba(112,0,255,0.06))',
  },
  shadows: {
    neonCyan: '0 0 20px rgba(0, 242, 255, 0.3)',
    neonPurple: '0 0 20px rgba(112, 0, 255, 0.3)',
    neonCyanStrong: '0 0 40px rgba(0, 242, 255, 0.5), 0 0 80px rgba(0, 242, 255, 0.2)',
    card: '0 8px 32px rgba(0, 0, 0, 0.4)',
  },
  fonts: {
    heading: "'Orbitron', sans-serif",
    body: "'Rajdhani', sans-serif",
  },
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '1024px',
    xl: '1200px',
  },
  transition: {
    fast: '0.2s ease',
    normal: '0.3s ease',
    slow: '0.5s ease',
  },
};

export default theme;
