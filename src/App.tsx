import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from '@/shell'
import { appRoutes } from '@/router/routes'

const KitPreview = lazy(() => import('@/router/KitPreview'))

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          {appRoutes.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
          <Route path="/__kit" element={<Suspense fallback={null}><KitPreview /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
