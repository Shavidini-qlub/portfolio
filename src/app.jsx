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
  // Pages mount as the splash slides away, so their own intros are visible.
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <SmoothScroll />
        <Splash onFinish={() => setReady(true)} />
        {ready && (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dev" element={<SidePage side="dev" />} />
            <Route path="/creator" element={<SidePage side="creator" />} />
            <Route
              path="/design"
              element={<Navigate to="/creator" replace />}
            />
            <Route path="/projects" element={<Navigate to="/dev" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </Router>
    </MotionConfig>
  );
}

export default App;
