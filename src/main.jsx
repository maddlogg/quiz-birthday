import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import App from './App'
import { migrateSessionProgress } from './progress'
import './styles.css'

const theme = createTheme({
  palette: {
    primary: { main: '#c53860' },
    text: { primary: '#541d32' },
  },
  typography: {
    fontFamily: 'Manrope, sans-serif',
    button: { textTransform: 'none', fontSize: '1rem', fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

migrateSessionProgress()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
