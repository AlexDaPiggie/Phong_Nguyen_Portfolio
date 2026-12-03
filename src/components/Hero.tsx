import { profileData } from '../data/profile';
import { Smiley } from './Smiley';

export const Hero = () => (
  <section className="w hero">
    <h1>
      Freaking love <br />
      <em>programming</em> <Smiley />
    </h1>
    <p>{profileData.intro}</p>
    <a className="go" href="#work">See my work</a>
  </section>
);
