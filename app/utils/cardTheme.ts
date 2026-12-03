/**
 * Share card colours as plain hex: the card is drawn on a canvas in a mode picked independently of the app,
 * so it cannot read the CSS variables. Values match the tokens in assets/css/main.css, except the lighter line.
 */
export const CARD_THEMES = {
  dark: { bg: '#0e1013', text: '#e8eaed', muted: '#9aa3ae', line: '#2c323c', empty: '#1f242c' },
  light: { bg: '#ffffff', text: '#1f2328', muted: '#59636e', line: '#e3e7ec', empty: '#ebedf0' }
} as const
