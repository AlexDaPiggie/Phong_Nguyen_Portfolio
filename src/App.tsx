import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ridge } from './components/Ridge';
import { Interests } from './components/Interests';
import { SelectedWork } from './components/SelectedWork';
import { MoreProjects } from './components/MoreProjects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { About } from './components/About';

export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Ridge />
      <Interests />
      <SelectedWork />
      <MoreProjects />
      <Skills />
      <Education />
      <About />
    </main>
  </>
);

export default App;
