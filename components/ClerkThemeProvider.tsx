'use client';

import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from '@/contexts/ThemeContext';

interface ClerkThemeProviderProps {
  children: React.ReactNode;
}

export default function ClerkThemeProvider({
  children,
}: ClerkThemeProviderProps) {
  const { theme } = useTheme();

  return (
    <ClerkProvider
      appearance={{
        baseTheme: theme === 'dark' ? dark : undefined,
        variables: {
          colorPrimary: theme === 'dark' ? '#8b5cf6' : '#7c3aed', // primary-500/600
          colorBackground: theme === 'dark' ? '#0f172a' : '#ffffff',
          colorInputBackground: theme === 'dark' ? '#1e293b' : '#f8fafc',
          colorInputText: theme === 'dark' ? '#f1f5f9' : '#0f172a',
          colorText: theme === 'dark' ? '#f1f5f9' : '#0f172a',
          colorTextSecondary: theme === 'dark' ? '#94a3b8' : '#64748b',
          colorNeutral: theme === 'dark' ? '#334155' : '#e2e8f0',
          borderRadius: '0.75rem',
        },
        elements: {
          formButtonPrimary: {
            backgroundColor: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
            '&:hover': {
              backgroundColor: theme === 'dark' ? '#7c3aed' : '#6d28d9',
            },
          },
          card: {
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            backdropFilter: 'blur(16px)',
            backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
            border: '1px solid',
            borderColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.5)',
          },
          headerTitle: {
            color: theme === 'dark' ? '#f8fafc' : '#0f172a',
            fontWeight: '700',
          },
          headerSubtitle: {
            color: theme === 'dark' ? '#94a3b8' : '#64748b',
          },
          socialButtonsBlockButton: {
            border: '1px solid',
            borderColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.5)',
            backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(248, 250, 252, 0.8)',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.7)' : 'rgba(248, 250, 252, 1)',
            },
          },
          dividerLine: {
            backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.8)' : 'rgba(226, 232, 240, 0.8)',
          },
          dividerText: {
            color: theme === 'dark' ? '#94a3b8' : '#64748b',
          },
          formFieldInput: {
            backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(248, 250, 252, 0.8)',
            backdropFilter: 'blur(8px)',
            border: '1px solid',
            borderColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.5)' : 'rgba(226, 232, 240, 0.5)',
            '&:focus': {
              borderColor: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
              boxShadow: '0 0 0 1px var(--clr-primary)',
            },
          },
          footerActionLink: {
            color: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
            '&:hover': {
              color: theme === 'dark' ? '#a78bfa' : '#8b5cf6',
            },
          },
          footerActionText: {
            color: theme === 'dark' ? '#94a3b8' : '#64748b',
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
