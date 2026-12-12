// Theme de Mantine derivado de diseno/guia_ux_ui (paleta, tipografía, radios).
// OJO: los mockups todavía no son finales (guía frontend, advertencia inicial):
// no hardcodear los 5 colores de KPI del Dashboard; el naranja debe predominar.
import {
  createTheme,
  darken,
  defaultVariantColorsResolver,
  parseThemeColor,
  type CSSVariablesResolver,
  type MantineColorsTuple,
  type VariantColorsResolver,
} from '@mantine/core';
import tabla from './tabla.module.css';

// Escalas de 10 tonos provisionales construidas alrededor del HEX oficial de cada token.
// Reemplazar por las tonalidades definitivas cuando se cierren en Figma.

/** color/accent/volt = #C3E504 (índice 6) */
const volt: MantineColorsTuple = [
  '#FBFEE0',
  '#F4FBC0',
  '#EEF7B0',
  '#E2F27A',
  '#D4EC45',
  '#C9E81F',
  '#C3E504',
  '#A3C003',
  '#7F9502',
  '#5C6B00',
];

/** color/accent/signal = #4361EE (índice 6), signal-soft = #E1E6FB (índice 1) */
const signal: MantineColorsTuple = [
  '#EEF0FE',
  '#E1E6FB',
  '#C3CDF8',
  '#A2B1F4',
  '#8095F1',
  '#6179EF',
  '#4361EE',
  '#3550D0',
  '#2A3FB3',
  '#1B2A99',
];

/** color/surface/ink = #1B1812 (índice 9), ink-soft = #26221A (8), border/inverse = #3A362C (6) */
const ink: MantineColorsTuple = [
  '#F5F4F2',
  '#E2E0DB',
  '#C4C0B6',
  '#9C978A',
  '#6E695D',
  '#4A453A',
  '#3A362C',
  '#2F2B22',
  '#26221A',
  '#1B1812',
];

/** color/surface/cloud = #F7F5F0 (índice 2), cloud-subtle = #EDEAE2 (índice 4) */
const cloud: MantineColorsTuple = [
  '#FFFFFF',
  '#FCFBF8',
  '#F7F5F0',
  '#F2EFE8',
  '#EDEAE2',
  '#E5E1D6',
  '#DDD8CB',
  '#D6D2C4',
  '#BDB8A8',
  '#A39E8C',
];

// Accesibilidad (WCAG AA, 4.5:1 en texto normal; hallazgos de Lighthouse del 2026-12-09):
// el texto de las variantes light y subtle (badges, alertas, "Ver todas") usa el tono 9 oscurecido,
// porque el tono por defecto no llega a 4.5:1 sobre su fondo claro en tamaños pequeños.
const variantColorResolver: VariantColorsResolver = (input) => {
  const base = defaultVariantColorsResolver(input);
  if (input.variant !== 'light' && input.variant !== 'subtle' && input.variant !== 'outline') {
    return base;
  }
  const parsed = parseThemeColor({ color: input.color || input.theme.primaryColor, theme: input.theme });
  if (!parsed.isThemeColor || !parsed.color) {
    return base;
  }
  // outline ("Iniciar anulación"): el texto naranja orange.7 daba 3.04:1 sobre blanco y 2.79:1 sobre cloud
  // (Lighthouse del 2026-12-12); el borde conserva el tono de acción.
  if (input.variant === 'outline') {
    return { ...base, color: darken(input.theme.colors[parsed.color][9], 0.2) };
  }
  return { ...base, color: darken(input.theme.colors[parsed.color][9], 0.35) };
};

/**
 * Texto secundario (c="dimmed") con color/text/secondary (ink.4, 5.47:1 sobre blanco y 5.02:1 sobre cloud),
 * en lugar del gris de Mantine (#868E96, 3.32:1). --g5-color-texto-acento: naranja oscuro para texto
 * (5.18:1 sobre blanco); orange.7 queda para fondos, bordes y gráficos.
 */
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: { '--g5-color-texto-acento': '#C2410C' },
  // El placeholder del selector de fechas (#ADB5BD) daba 1.8:1 sobre el fondo del filtro de Pedidos.
  light: { '--mantine-color-dimmed': '#6E695D', '--mantine-color-placeholder': '#6E695D' },
  dark: {},
});

const ETIQUETA_CONTROL_PAGINA = {
  first: 'Primera página',
  previous: 'Página anterior',
  next: 'Página siguiente',
  last: 'Última página',
} as const;

export const theme = createTheme({
  // color/action/primary = orange.7 (#F76707)
  primaryColor: 'orange',
  primaryShade: 7,
  autoContrast: true,
  // Con 0.25 el naranja de acción (luminancia 0.29) lleva texto ink en vez de blanco: 5.82:1 contra 3.04:1
  // (combinaciones-contraste.md: el botón principal no usa texto blanco).
  luminanceThreshold: 0.25,
  black: '#1B1812',
  variantColorResolver,
  colors: { volt, signal, ink, cloud },

  // Tipografía: Inter para cuerpo, Oswald para títulos (ver src/theme/global.css)
  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  headings: {
    fontFamily: 'Oswald, "Segoe UI", sans-serif',
    fontWeight: '700',
    sizes: {
      h1: { fontSize: '2rem', lineHeight: '2.5rem' },
      h2: { fontSize: '1.75rem', lineHeight: '2.25rem' },
      h3: { fontSize: '1.5rem', lineHeight: '2rem' },
      h4: { fontSize: '1.25rem', lineHeight: '1.75rem' },
    },
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
  },

  // Radios: xs 4, sm 8 (por defecto), md 12 (tarjetas), lg 16 (modales), xl = pill
  radius: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '999px',
  },
  defaultRadius: 'sm',

  // Foco de teclado con color/accent/signal
  focusRing: 'auto',

  components: {
    Card: { defaultProps: { radius: 'md', withBorder: true } },
    Paper: { defaultProps: { radius: 'md' } },
    Modal: { defaultProps: { radius: 'lg', centered: true } },
    Badge: { defaultProps: { radius: 'xl' } },
    // La página activa se marca con fondo oscuro (Mockups 02 y 04, sección de paginación)
    // Las flechas solo tienen un ícono: sin aria-label el lector de pantalla las anuncia como "botón".
    Pagination: {
      defaultProps: {
        color: 'ink.9',
        getControlProps: (control: keyof typeof ETIQUETA_CONTROL_PAGINA) => ({ 'aria-label': ETIQUETA_CONTROL_PAGINA[control] }),
      },
    },
    // Cabecera de tabla con fondo cloud-subtle (Mockups 02 a 04)
    Table: { classNames: { thead: tabla.thead, th: tabla.th } },
  },
});
