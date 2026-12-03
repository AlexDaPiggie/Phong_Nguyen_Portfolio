import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ridge } from './components/Ridge';
import { Interests } from './components/Interests';

export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Ridge />
      <Interests />
    </main>
  </>
);

export default App;
