import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Overview } from '@/pages/Overview'
import { Playground } from '@/pages/Playground'
import { Presentation } from '@/pages/Presentation'
import { RealValidation } from '@/pages/RealValidation'
import { Report } from '@/pages/Report'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/presentation" element={<Presentation />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/validation" element={<RealValidation />} />
        <Route path="/report" element={<Report />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
