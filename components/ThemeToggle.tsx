'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className='relative w-12 h-12 rounded-full'>
        <div className='absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full backdrop-blur-sm flex items-center justify-center'>
          <div className='w-5 h-5 rounded-full bg-foreground/80' />
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className={`relative w-12 h-12 rounded-full transition-all duration-300 ${
        isHovered ? 'scale-105' : 'scale-100'
      } ${isPressed ? 'scale-95' : ''}`}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className='absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300'>
        <div className={`w-5 h-5 rounded-full transition-all duration-500 ease-in-out ${
          theme === 'light' 
            ? 'bg-amber-400 shadow-[0_0_15px_2px_rgba(251,191,36,0.6)]' 
            : 'bg-blue-300 shadow-[0_0_15px_2px_rgba(147,197,253,0.6)]'
        }`}>
          <div className='relative w-full h-full flex items-center justify-center'>
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              theme === 'light' ? 'opacity-100' : 'opacity-0'
            }`}>
              <svg 
                xmlns='http://www.w3.org/2000/svg' 
                viewBox='0 0 24 24' 
                fill='currentColor' 
                className='w-3 h-3 text-amber-800'
              >
                <path d='M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z' />
              </svg>
            </div>
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              theme === 'dark' ? 'opacity-100' : 'opacity-0'
            }`}>
              <svg 
                xmlns='http://www.w3.org/2000/svg' 
                viewBox='0 0 24 24' 
                fill='currentColor' 
                className='w-3 h-3 text-blue-900'
              >
                <path fillRule='evenodd' d='M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z' clipRule='evenodd' />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
