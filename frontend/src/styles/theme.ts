import { createTheme } from '@mui/material/styles';

const GLASS_BG_RAISED = 'rgba(255,255,255,0.92)';
const GLASS_BLUR_NAV  = 'blur(12px)';
const SHADOW_SM       = '0 1px 3px rgba(0,0,0,0.08)';
const SHADOW_MD       = '0 2px 6px rgba(0,0,0,0.08)';

export const theme = createTheme({
  palette: {
    primary:    { main: '#1e40af', light: '#3b82f6', dark: '#1e3a8a', contrastText: '#fff' },
    secondary:  { main: '#0891b2', light: '#22d3ee', dark: '#0e7490', contrastText: '#fff' },
    success:    { main: '#047857', light: '#10b981', dark: '#065f46' },
    warning:    { main: '#b45309', light: '#f59e0b', dark: '#92400e' },
    error:      { main: '#b91c1c', light: '#ef4444', dark: '#7f1d1d' },
    background: { default: '#f1f5f9', paper: '#fff' },
    text: {
      primary:   '#0f172a',
      secondary: '#475569',
      disabled:  '#94a3b8',
    },
    divider: 'rgba(148,163,184,0.16)',
  },

  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.026em', lineHeight: 1.25 },
    h5: { fontWeight: 700, letterSpacing: '-0.022em', lineHeight: 1.3  },
    h6: { fontWeight: 600, letterSpacing: '-0.016em' },
    subtitle1: { fontWeight: 500, letterSpacing: '-0.006em' },
    body1:   { fontSize: '0.9375rem', lineHeight: 1.65 },
    body2:   { fontSize: '0.8125rem', lineHeight: 1.55 },
    caption: { fontSize: '0.75rem',   letterSpacing: '0.012em' },
    button:  { textTransform: 'none', fontWeight: 600, letterSpacing: '0.008em' },
    overline:{ textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.6875rem' },
  },

  shape: { borderRadius: 14 },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: '100%' },
        body: {
          minHeight: '100vh',
          background: '#f1f5f9',
        },
        '*': { boxSizing: 'border-box' },
        '::-webkit-scrollbar':       { width: 6 },
        '::-webkit-scrollbar-track': { background: 'transparent' },
        '::-webkit-scrollbar-thumb': { background: 'rgba(148,163,184,0.38)', borderRadius: 8 },
      },
    },

    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          background:              GLASS_BG_RAISED,
          backdropFilter:          GLASS_BLUR_NAV,
          WebkitBackdropFilter:    GLASS_BLUR_NAV,
          borderBottom:            '1px solid rgba(148,163,184,0.14)',
          color:                   '#0f172a',
          boxShadow:               SHADOW_SM,
        },
      },
    },

    MuiToolbar: {
      styleOverrides: {
        root: { minHeight: '60px !important', paddingLeft: '24px !important', paddingRight: '24px !important' },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root:      { minHeight: 60 },
        indicator: { backgroundColor: '#1e40af', height: 2, borderRadius: '2px 2px 0 0' },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight:    500,
          fontSize:      '0.875rem',
          letterSpacing: '-0.006em',
          color:         '#64748b',
          minHeight:     60,
          padding:       '0 18px',
          '&.Mui-selected': { color: '#1e40af', fontWeight: 700 },
        },
      },
    },

    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          background:   '#fff',
          border:       '1px solid rgba(0,0,0,0.08)',
          borderRadius: 8,
          boxShadow:    'none',
          backdropFilter: 'none',
          transition:   'background 0.15s',
          '&:hover': {
            boxShadow: 'none',
            transform: 'none',
          },
        },
      },
    },

    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          background: '#fff',
          border:     '1px solid rgba(0,0,0,0.08)',
          boxShadow:  'none',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, padding: '6px 16px', fontSize: '0.8125rem' },
        contained: {
          boxShadow: SHADOW_SM,
          '&:hover': { boxShadow: SHADOW_MD },
        },
        outlined: {
          background:  '#fff',
          borderColor: 'rgba(0,0,0,0.18)',
          '&:hover': {
            background:  '#f8fafc',
            borderColor: 'rgba(0,0,0,0.28)',
          },
        },
        text: {
          '&:hover': { background: 'rgba(30,64,175,0.06)' },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize:   '0.715rem',
          height:     24,
          borderRadius: 7,
          letterSpacing: '0.01em',
        },
      },
    },

    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          background:  '#fff',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          border:      '1px solid rgba(0,0,0,0.12)',
          borderRadius: 10,
          padding:     2,
          gap:         2,
        },
        grouped: {
          border:    'none !important',
          margin:    '0 !important',
          '&:not(:last-of-type)': { borderRadius: '8px !important' },
          '&:not(:first-of-type)': { borderRadius: '8px !important' },
        },
      },
    },

    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight:    500,
          fontSize:      '0.8125rem',
          padding:       '4px 14px',
          borderRadius:  '8px !important',
          color:         '#475569',
          '&.Mui-selected': {
            background:   'rgba(30,64,175,0.10)',
            borderRadius: '8px !important',
            color:        '#1e40af',
            fontWeight:   700,
            '&:hover': { background: 'rgba(30,64,175,0.14)' },
          },
          '&:hover': { background: 'rgba(30,64,175,0.05)' },
        },
      },
    },

    MuiSelect: {
      styleOverrides: {
        select: { paddingTop: 9, paddingBottom: 9, fontSize: '0.875rem' },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background:  '#fff',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderRadius: '8px',
        },
        notchedOutline: { borderColor: 'rgba(0,0,0,0.18)' },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: '0.875rem', color: '#64748b' },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root: {
          background:  '#fff',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          border:      '1px solid rgba(0,0,0,0.08)',
          borderRadius: 8,
          fontSize:    '0.875rem',
        },
      },
    },

    MuiSkeleton: {
      styleOverrides: {
        root: { background: 'rgba(148,163,184,0.13)', borderRadius: 14 },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'rgba(148,163,184,0.16)' },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          '&:hover': { background: 'rgba(30,64,175,0.06)' },
        },
      },
    },

    MuiPaginationItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          fontSize: '0.8125rem',
          '&.Mui-selected': {
            background:  'rgba(30,64,175,0.10)',
            color:       '#1e40af',
            fontWeight:  700,
            '&:hover':   { background: 'rgba(30,64,175,0.16)' },
          },
        },
      },
    },

    MuiContainer: {
      styleOverrides: {
        root: { paddingLeft: '24px', paddingRight: '24px' },
      },
    },
  },
});
