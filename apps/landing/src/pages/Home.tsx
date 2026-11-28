import { BlogPreview } from '../components/BlogPreview';
import { Cta } from '../components/Cta';
import { Developers } from '../components/Developers';
import { Faq } from '../components/Faq';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { Numbers } from '../components/Numbers';
import { PinnedHow } from '../components/PinnedHow';
import { Platforms } from '../components/Platforms';
import { QuestMap } from '../components/QuestMap';
import { Trust } from '../components/Trust';

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Numbers />
      <PinnedHow />
      <QuestMap />
      <Platforms />
      <Trust />
      <Developers />
      <BlogPreview />
      <Faq />
      <Cta />
    </>
  );
}
