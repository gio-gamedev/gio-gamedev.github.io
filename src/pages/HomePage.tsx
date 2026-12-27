import { BrandStrip } from '../components/BrandStrip';
import { Education } from '../components/Education';
import { Experience } from '../components/Experience';
import { Gaming } from '../components/Gaming';
import { Hero } from '../components/Hero';
import { PracticeTeaser } from '../components/PracticeTeaser';
import { Projects } from '../components/Projects';
import { Recognition } from '../components/Recognition';
import { Skills } from '../components/Skills';

/**
 * The home page, in the order a recruiter for a game QA role reads it: who I am, where I worked, the games
 * that show it, the brands behind them, what I can do, recognition, education and, last, what I play. The contact band comes from App. Loaded on its own
 * (see src/main.tsx), so the catalog page's code never ships with it.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <BrandStrip />
      <Skills />
      {__SHOW_PRACTICE__ && <PracticeTeaser />}
      <Recognition />
      <Education />
      <Gaming />
    </>
  );
}
