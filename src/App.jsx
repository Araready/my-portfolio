import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home'
import Resume from './components/Resume';
import Moments from './components/Moments';


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/"        element={<Home />} />
            <Route path="/resume"  element={<Resume />} />
            <Route path="/moments" element={<Moments />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;