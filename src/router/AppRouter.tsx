import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from 'react-router'

import { MainLayout } from '../components/layout/MainLayout'
import { HomePage } from '../pages/HomePage'
import { PrivacyPage } from '../pages/PrivacyPage'
import { NotFoundPage } from '../pages/NotFoundPage'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<MainLayout />}>

      <Route
        index
        element={<HomePage />}
      />

      <Route
        path="trabaja-conmigo"
        element={
          <Navigate
            to="/#trabaja-conmigo"
            replace
          />
        }
      />

      <Route
        path="privacidad"
        element={<PrivacyPage />}
      />

      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Route>,
  ),
)

export function AppRouter() {
  return <RouterProvider router={router} />
}