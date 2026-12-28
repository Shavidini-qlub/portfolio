import { useEffect, useState } from 'react';

import {
  AboutMe,
  Certifications,
  Contact,
  Experience,
  Hero,
  Projects,
  Skills,
  Splash,
} from '@/components';
import { Footer } from '@/components/layout/footer';
import { NavBar } from '@/components/layout/navbar';
import { motion } from 'framer-motion';

function Home() {
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    document.title = `${profile.name} - Developer & Creator`;
    document.body.style.backgroundColor = '#fff';
  }, []);

  return (
    <div>
      {showSplash ? (
        <Splash />
      ) : (
        <>
          <NavBar />
          <Hero />
          <AboutMe />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default Home;
