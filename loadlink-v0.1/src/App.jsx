import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import PostLoad from './pages/PostLoad.jsx'
import FindLoads from './pages/FindLoads.jsx'
import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/post' element={<PostLoad />} />
        <Route path='/find' element={<FindLoads />} />
      </Routes>
    </div>
  )
}
