import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import PageContainer from './components/PageContainer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Programs from './pages/Programs.jsx'
import Education from './pages/Education.jsx'
import Research from './pages/Research.jsx'
import CommunityService from './pages/CommunityService.jsx'
import CooperativeCommunication from './pages/CooperativeCommunication.jsx'
import Contact from './pages/Contact.jsx'
import Donate from './pages/Donate.jsx'
import Privacy from './pages/Privacy.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route element={<PageContainer />}>
          <Route path="about" element={<About />} />
          <Route path="programs" element={<Programs />} />
          <Route path="education" element={<Education />} />
          <Route path="research" element={<Research />} />
          <Route path="community-service">
            <Route index element={<CommunityService />} />
            <Route path="cooperative-communication" element={<CooperativeCommunication />} />
          </Route>
          <Route path="contact" element={<Contact />} />
          <Route path="donate" element={<Donate />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}
