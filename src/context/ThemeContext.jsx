import React, { createContext, useState, useMemo } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        document.documentElement.setAttribute('data-theme', next === 'dark' ? 'dark' : '');
      } catch (e) {}
      return next;
    });
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  // Set initial data-theme on mount
  try {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  } catch (e) {}

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};