import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreatePaste from './components/CreatePaste';
import ViewPaste from './components/ViewPaste';
import { square } from 'ldrs';
import './css/pulsar.css';

square.register();

function App() {
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="outer-loader">
        <l-square size="100" stroke="8" strokeLength="0.55" bgOpacity="0.1" speed="4.1" color="#bfdbfe"></l-square>
      </div>
    );
  }

  return (
    <Router>
      <div className="loader-fade-in min-h-screen bg-[#1E293B] py-8">
        <div className="container mx-auto">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-center mb-4 text-[#bfdbfe]">Wild Pastebin</h1>
          <Routes>
            <Route path="/" element={<CreatePaste />} />
            <Route path="/paste/:id" element={<ViewPaste />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;