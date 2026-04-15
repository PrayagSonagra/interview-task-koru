import './index.css'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext'
import { Layout } from './components/Layout'
import { DashboardPage } from './pages/DashboardPage'

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <DashboardPage />
      </Layout>

      {/* Global toast container — positioned top-right */}
      <Toaster position="top-right" />
    </ThemeProvider>
  )
}

export default App
