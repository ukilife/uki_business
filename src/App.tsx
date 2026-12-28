import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { BusinessModel } from '@/pages/BusinessModel'
import { Home } from '@/pages/Home'
import { IdeaLab } from '@/pages/IdeaLab'
import { Playground } from '@/pages/Playground'
import { Presentation } from '@/pages/Presentation'
import { RealValidation } from '@/pages/RealValidation'
import { Report } from '@/pages/Report'
import { ValidationOverview } from '@/pages/ValidationOverview'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/validation-overview" element={<ValidationOverview />} />
        <Route path="/presentation" element={<Presentation />} />
        <Route path="/idea-lab" element={<IdeaLab />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/validation" element={<RealValidation />} />
        <Route path="/business-model" element={<BusinessModel />} />
        <Route path="/report" element={<Report />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
