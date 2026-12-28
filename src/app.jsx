import { useState } from 'react';

import { SmoothScroll } from '@/components/motion';
import { Splash } from '@/components/motion/splash';
import { Home, SidePage } from '@/pages';
import '@/styles/index.css';
import { MotionConfig } from 'framer-motion';
import {
  Navigate,
  Route,
  HashRouter as Router,
  Routes,
} from 'react-router-dom';

// HashRouter keeps sub-pages working on GitHub Pages (no server-side rewrites).
function App() {
  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowSplash(false);
    }, 3500);

    return () => clearTimeout(timeout);
  }, []);

  let basename = '/';
  if (window.location.hostname.includes('github.io')) {
    basename = '/shavidiniekanayake/';
  }

  return (
    <Router basename={basename}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsList />} />
      </Routes>
    </Router>
  );
}

export default App;
