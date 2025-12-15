import { moderateScale } from '../utils/responsive';

export const COLORS = {
  primary: '#8B5CF6', // Vibrant Violet
  secondary: '#EC4899', // Hot Pink
  accent: '#06B6D4', // Cyan
  background: '#F8FAFC', // Very light cool gray
  card: '#FFFFFF',
  text: '#1E293B', // Slate 800
  textSecondary: '#64748B', // Slate 500
  danger: '#F43F5E', // Rose 500
  warning: '#F59E0B', // Amber 500
  success: '#10B981', // Emerald 500
  border: '#E2E8F0', // Slate 200
  timeline: '#E2E8F0',
  event: '#EDE9FE', // Violet 100
  task: '#FFFFFF',

  // Specific UI accents
  tabBarActive: '#8B5CF6',
  tabBarInactive: '#94A3B8',
};

export const FONTS = {
  h1: { fontSize: moderateScale(28), fontWeight: '800', letterSpacing: -0.5 },
  h2: { fontSize: moderateScale(22), fontWeight: '700', letterSpacing: -0.5 },
  h3: { fontSize: moderateScale(18), fontWeight: '700' }, // Bolder
  body: { fontSize: moderateScale(16), fontWeight: '500' }, // Slightly heavier for readability
  caption: { fontSize: moderateScale(12), fontWeight: '600' },
  small: { fontSize: moderateScale(11), fontWeight: '600' },
};
