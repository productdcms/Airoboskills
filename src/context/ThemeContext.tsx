import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeId = 'sea-green' | 'cream' | 'onyx' | 'spicy-paprika';
export type BgImageId = 'network' | 'lab';
export type ThemeMode = 'light' | 'dark';

export interface ColorTheme {
  id: ThemeId;
  name: string;
  hex: string;
  textDark: boolean;
  accent: string;
  accentHover: string;
  glow: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  btnText: string;
  gradient: string;
  ambientGlow: string;
}

export const LIGHT_THEMES: Record<ThemeId, ColorTheme> = {
  'sea-green': {
    id: 'sea-green',
    name: 'Sky Blue',
    hex: '#007AD9',
    textDark: false,
    accent: '#007AD9',
    accentHover: '#0066B8',
    glow: 'rgba(0, 122, 217, 0.25)',
    badgeBg: '#F4F5F7',
    badgeBorder: 'rgba(11, 13, 15, 0.08)',
    badgeText: '#0B0D0F',
    btnText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #007AD9 0%, #3BB3FF 100%)',
    ambientGlow: 'rgba(0, 122, 217, 0.12)',
  },
  'cream': {
    id: 'cream',
    name: 'Electric Lime',
    hex: '#DCFF50',
    textDark: true,
    accent: '#84A800',
    accentHover: '#6B8800',
    glow: 'rgba(220, 255, 80, 0.45)',
    badgeBg: 'rgba(220, 255, 80, 0.25)',
    badgeBorder: 'rgba(132, 168, 0, 0.25)',
    badgeText: '#0B0D0F',
    btnText: '#0B0D0F',
    gradient: 'linear-gradient(135deg, #007AD9 0%, #84A800 100%)',
    ambientGlow: 'rgba(220, 255, 80, 0.2)',
  },
  'onyx': {
    id: 'onyx',
    name: 'Obsidian',
    hex: '#0B0D0F',
    textDark: false,
    accent: '#0B0D0F',
    accentHover: '#1E242B',
    glow: 'rgba(11, 13, 15, 0.2)',
    badgeBg: 'rgba(11, 13, 15, 0.06)',
    badgeBorder: 'rgba(11, 13, 15, 0.15)',
    badgeText: '#0B0D0F',
    btnText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #0B0D0F 0%, #4A5568 100%)',
    ambientGlow: 'rgba(11, 13, 15, 0.08)',
  },
  'spicy-paprika': {
    id: 'spicy-paprika',
    name: 'Azure Pulse',
    hex: '#0A95F5',
    textDark: false,
    accent: '#0A95F5',
    accentHover: '#007AD9',
    glow: 'rgba(10, 149, 245, 0.28)',
    badgeBg: 'rgba(10, 149, 245, 0.1)',
    badgeBorder: 'rgba(10, 149, 245, 0.25)',
    badgeText: '#0066B8',
    btnText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #0A95F5 0%, #3BB3FF 100%)',
    ambientGlow: 'rgba(10, 149, 245, 0.15)',
  },
};

export const DARK_THEMES: Record<ThemeId, ColorTheme> = {
  'sea-green': {
    id: 'sea-green',
    name: 'Sky Blue',
    hex: '#0A95F5',
    textDark: false,
    accent: '#3BB3FF',
    accentHover: '#66C5FF',
    glow: 'rgba(59, 179, 255, 0.35)',
    badgeBg: 'rgba(59, 179, 255, 0.14)',
    badgeBorder: 'rgba(59, 179, 255, 0.35)',
    badgeText: '#E0F4FF',
    btnText: '#0B0D0F',
    gradient: 'linear-gradient(135deg, #3BB3FF 0%, #DCFF50 100%)',
    ambientGlow: 'rgba(0, 122, 217, 0.35)',
  },
  'cream': {
    id: 'cream',
    name: 'Electric Lime',
    hex: '#DCFF50',
    textDark: true,
    accent: '#DCFF50',
    accentHover: '#E8FF80',
    glow: 'rgba(220, 255, 80, 0.45)',
    badgeBg: 'rgba(220, 255, 80, 0.16)',
    badgeBorder: 'rgba(220, 255, 80, 0.45)',
    badgeText: '#DCFF50',
    btnText: '#0B0D0F',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #DCFF50 100%)',
    ambientGlow: 'rgba(220, 255, 80, 0.3)',
  },
  'onyx': {
    id: 'onyx',
    name: 'Obsidian',
    hex: '#111419',
    textDark: false,
    accent: '#F1F5F9',
    accentHover: '#FFFFFF',
    glow: 'rgba(255, 255, 255, 0.25)',
    badgeBg: 'rgba(255, 255, 255, 0.1)',
    badgeBorder: 'rgba(255, 255, 255, 0.25)',
    badgeText: '#FFFFFF',
    btnText: '#0B0D0F',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #94A3B8 100%)',
    ambientGlow: 'rgba(200, 220, 240, 0.2)',
  },
  'spicy-paprika': {
    id: 'spicy-paprika',
    name: 'Azure Pulse',
    hex: '#007AD9',
    textDark: false,
    accent: '#3BB3FF',
    accentHover: '#66C5FF',
    glow: 'rgba(59, 179, 255, 0.4)',
    badgeBg: 'rgba(59, 179, 255, 0.16)',
    badgeBorder: 'rgba(59, 179, 255, 0.4)',
    badgeText: '#BAE6FD',
    btnText: '#0B0D0F',
    gradient: 'linear-gradient(135deg, #3BB3FF 0%, #007AD9 100%)',
    ambientGlow: 'rgba(0, 122, 217, 0.4)',
  },
};

export const THEMES = LIGHT_THEMES;

export const BG_PRESETS: Record<BgImageId, { id: BgImageId; name: string; url: string }> = {
  network: {
    id: 'network',
    name: 'AI Neural Network',
    url: '/ai-network-bg.jpg',
  },
  lab: {
    id: 'lab',
    name: 'Robotics Lab',
    url: '/robotics-lab-bg.jpg',
  },
};

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
  currentTheme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  currentBg: BgImageId;
  setBg: (bg: BgImageId) => void;
  activeThemeData: ColorTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('airobo_mode') as ThemeMode;
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('airobo_theme') as ThemeId;
    return saved && LIGHT_THEMES[saved] ? saved : 'sea-green';
  });

  const [currentBg, setCurrentBg] = useState<BgImageId>(() => {
    const saved = localStorage.getItem('airobo_bg') as BgImageId;
    return saved && BG_PRESETS[saved] ? saved : 'network';
  });

  const applyTheme = (currentMode: ThemeMode, themeId: ThemeId, bgId: BgImageId) => {
    const themesSet = currentMode === 'light' ? LIGHT_THEMES : DARK_THEMES;
    const theme = themesSet[themeId] || themesSet['sea-green'];
    const bg = BG_PRESETS[bgId] || BG_PRESETS['network'];
    const root = document.documentElement;

    root.setAttribute('data-mode', currentMode);
    root.setAttribute('data-theme', themeId);

    if (currentMode === 'light') {
      root.style.setProperty('--bg-primary', '#F4F4F2');
      root.style.setProperty('--bg-secondary', '#EAEAE7');
      root.style.setProperty('--bg-card', '#FFFFFF');
      root.style.setProperty('--bg-card-hover', '#FFFFFF');
      root.style.setProperty('--border-color', 'rgba(17, 18, 19, 0.12)');
      root.style.setProperty('--border-subtle', 'rgba(17, 18, 19, 0.08)');
      root.style.setProperty('--text-primary', '#141516');
      root.style.setProperty('--text-secondary', '#5B6064');
      root.style.setProperty('--text-cream', '#FF5511');
      root.style.setProperty('--text-muted', '#82868A');
    } else {
      root.style.setProperty('--bg-primary', '#121314');
      root.style.setProperty('--bg-secondary', '#181A1C');
      root.style.setProperty('--bg-card', '#1A1C1E');
      root.style.setProperty('--bg-card-hover', '#212427');
      root.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.12)');
      root.style.setProperty('--border-subtle', 'rgba(255, 255, 255, 0.07)');
      root.style.setProperty('--text-primary', '#F4F4F2');
      root.style.setProperty('--text-secondary', '#A6ACB0');
      root.style.setProperty('--text-cream', '#FF5511');
      root.style.setProperty('--text-muted', '#787E82');
    }

    root.style.setProperty('--color-primary-accent', theme.accent);
    root.style.setProperty('--color-primary-accent-hover', theme.accentHover);
    root.style.setProperty('--color-primary-accent-glow', theme.glow);
    root.style.setProperty('--color-primary-accent-subtle', theme.badgeBg);
    root.style.setProperty('--color-primary-accent-border', theme.badgeBorder);
    root.style.setProperty('--color-btn-text', theme.btnText);
    root.style.setProperty('--color-accent-gradient', theme.gradient);
    root.style.setProperty('--theme-ambient-glow', theme.ambientGlow);
    root.style.setProperty('--color-badge-bg', theme.badgeBg);
    root.style.setProperty('--color-badge-border', theme.badgeBorder);
    root.style.setProperty('--color-badge-text', theme.badgeText);
    root.style.setProperty('--color-nav-active', theme.accent);
    root.style.setProperty('--theme-bg-image', `url('${bg.url}')`);
  };

  useEffect(() => {
    applyTheme(mode, currentTheme, currentBg);
    localStorage.setItem('airobo_mode', mode);
  }, [mode]);

  useEffect(() => {
    applyTheme(mode, currentTheme, currentBg);
    localStorage.setItem('airobo_theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    applyTheme(mode, currentTheme, currentBg);
    localStorage.setItem('airobo_bg', currentBg);
  }, [currentBg]);

  const toggleMode = () => {
    setModeState(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
  };

  const setTheme = (themeId: ThemeId) => {
    setCurrentTheme(themeId);
  };

  const setBg = (bgId: BgImageId) => {
    setCurrentBg(bgId);
  };

  const currentThemesSet = mode === 'light' ? LIGHT_THEMES : DARK_THEMES;

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleMode,
        setMode,
        currentTheme,
        setTheme,
        currentBg,
        setBg,
        activeThemeData: currentThemesSet[currentTheme] || currentThemesSet['sea-green'],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
