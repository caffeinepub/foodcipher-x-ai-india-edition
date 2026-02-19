import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AccessibilityContextType {
  isAccessibilityMode: boolean;
  toggleAccessibility: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(() => {
    const saved = localStorage.getItem('foodcipher-accessibility');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('foodcipher-accessibility', String(isAccessibilityMode));
    if (isAccessibilityMode) {
      document.documentElement.classList.add('accessibility-mode');
    } else {
      document.documentElement.classList.remove('accessibility-mode');
    }
  }, [isAccessibilityMode]);

  const toggleAccessibility = () => setIsAccessibilityMode(!isAccessibilityMode);

  return (
    <AccessibilityContext.Provider value={{ isAccessibilityMode, toggleAccessibility }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
