import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar';
import About from './components/About';
import Resume from './components/Resume';
import Moments from './components/Moments';


function App() {
  return (
    <BrowserRouter>
      <div className="app">

      <Navbar />
      
      <main className="main-content">
        <Routes>
          <Route path="/"   element={<About />} />
          <Route path="/resume"  element={<Resume />} />
          <Route path="/moments"   element={<Moments />} />
        </Routes>
      </main>

      </div>
    </BrowserRouter>
  );
}

export default App;

