import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ridge } from './components/Ridge';
import { Interests } from './components/Interests';
import { SelectedWork } from './components/SelectedWork';
import { MoreProjects } from './components/MoreProjects';

export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Ridge />
      <Interests />
      <SelectedWork />
      <MoreProjects />
    </main>
  </>
);

export default App;
