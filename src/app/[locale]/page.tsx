'use client';

import { About, Contact, Featured, Hero, Jobs, Projects } from '@/components';

const Homepage = () => {
  return (
    <main className="fillHeight">
      <Hero />
      <About />
      <Jobs />
      <Featured />
      <Projects />
      <Contact />
    </main>
  );
};

export default Homepage;
