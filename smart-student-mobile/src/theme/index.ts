/**
 * Theme configuration for Smart Student Mobile
 */

export const colors = {
  // Primary colors
  primary: {
    main: '#3B82F6',     // Blue
    light: '#60A5FA',
    dark: '#2563EB',
    contrast: '#FFFFFF',
  },
  // Secondary colors
  secondary: {
    main: '#8B5CF6',     // Purple
    light: '#A78BFA',
    dark: '#7C3AED',
    contrast: '#FFFFFF',
  },
  // Success
  success: {
    main: '#10B981',
    light: '#34D399',
    dark: '#059669',
    contrast: '#FFFFFF',
  },
  // Warning
  warning: {
    main: '#F59E0B',
    light: '#FBBF24',
    dark: '#D97706',
    contrast: '#000000',
  },
  // Error
  error: {
    main: '#EF4444',
    light: '#F87171',
    dark: '#DC2626',
    contrast: '#FFFFFF',
  },
  // Neutral
  neutral: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  // Background
  background: {
    default: '#F9FAFB',
    paper: '#FFFFFF',
    dark: '#111827',
  },
  // Text
  text: {
    primary: '#111827',
    secondary: '#4B5563',
    disabled: '#9CA3AF',
    inverse: '#FFFFFF',
  },
  // Subject colors (for different subjects)
  subjects: {
    matematicas: { bg: '#DBEAFE', text: '#1E40AF', accent: '#3B82F6' },
    lenguaje: { bg: '#FCE7F3', text: '#9D174D', accent: '#EC4899' },
    ciencias: { bg: '#D1FAE5', text: '#065F46', accent: '#10B981' },
    historia: { bg: '#FEF3C7', text: '#92400E', accent: '#F59E0B' },
    ingles: { bg: '#E0E7FF', text: '#3730A3', accent: '#6366F1' },
    educacionFisica: { bg: '#FFEDD5', text: '#C2410C', accent: '#F97316' },
    arte: { bg: '#F3E8FF', text: '#6B21A8', accent: '#A855F7' },
    musica: { bg: '#CFFAFE', text: '#0E7490', accent: '#06B6D4' },
    tecnologia: { bg: '#F1F5F9', text: '#334155', accent: '#64748B' },
  },
  // Roles
  roles: {
    admin: { bg: '#FEE2E2', text: '#991B1B', accent: '#EF4444' },
    teacher: { bg: '#DBEAFE', text: '#1E40AF', accent: '#3B82F6' },
    student: { bg: '#D1FAE5', text: '#065F46', accent: '#10B981' },
    guardian: { bg: '#F3E8FF', text: '#6B21A8', accent: '#A855F7' },
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body1: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
};
