import { createHashRouter, RouterProvider } from 'react-router'
import { AppLayout } from './layouts/AppLayout'
import { MapPage } from './pages/MapPage'
import { TimelinePage } from './pages/TimelinePage'
import { SavedPage } from './pages/SavedPage'
import { AboutPage } from './pages/AboutPage'
import { StyleguidePage } from './pages/StyleguidePage'

// Hash routing (/#/timeline) so deep links work on GitHub Pages,
// which has no server to send every path to index.html.
const router = createHashRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <MapPage /> },
      { path: '/timeline', element: <TimelinePage /> },
      { path: '/saved', element: <SavedPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/styleguide', element: <StyleguidePage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
