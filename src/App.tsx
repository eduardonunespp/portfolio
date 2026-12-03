import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { routes } from './routes'

/** Route tree (router-agnostic so tests can wrap it in a MemoryRouter). */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
