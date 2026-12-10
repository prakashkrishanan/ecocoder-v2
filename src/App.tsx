
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { Landing } from './pages/Landing';
import { Convert } from './pages/Convert';
import { Impact } from './pages/Impact';
import { About } from './pages/About';
import { Resources } from './pages/Resources';
import { Heatmap } from './pages/Heatmap';
import { supabase } from './lib/supabase';

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session && location.pathname === '/app') {
        navigate('/');
      }
    }).catch(() => { });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && location.pathname === '/app') {
        navigate('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [location.pathname, navigate]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/app" element={<Home />} />
      <Route path="/heatmap" element={<Heatmap />} />
      <Route path="/convert" element={<Convert />} />
      <Route path="/impact" element={<Impact />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
