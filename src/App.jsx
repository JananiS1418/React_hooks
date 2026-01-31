import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import UseStatePage from './pages/UseStatePage';
import UseEffectPage from './pages/UseEffectPage';
import UseRefPage from './pages/UseRefPage';
import UseContextPage from './pages/UseContextPage';
import DifferencePage from './pages/DifferencePage';

const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-slate-900 min-h-screen text-white font-sans selection:bg-cyan-500/30">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/usestate" element={<UseStatePage />} />
          <Route path="/useeffect" element={<UseEffectPage />} />
          <Route path="/useref" element={<UseRefPage />} />
          <Route path="/usecontext" element={<UseContextPage />} />
          <Route path="/differences" element={<DifferencePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App