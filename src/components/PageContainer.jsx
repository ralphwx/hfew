import { Outlet } from 'react-router'

// Centered content width for every page except Home, which has full-width sections.
export default function PageContainer() {
  return (
    <div className="container page">
      <Outlet />
    </div>
  )
}
