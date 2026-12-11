import Nav from '@/components/sections/Nav';
import Press from '@/components/sections/Press';
import Inks from '@/components/sections/Inks';
import Process from '@/components/sections/Process';
import Studio from '@/components/sections/Studio';
import Editions from '@/components/sections/Editions';
import Workshops from '@/components/sections/Workshops';
import Quote from '@/components/sections/Quote';
import Runs from '@/components/sections/Runs';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Press />
        <Inks />
        <Process />
        <Studio />
        <Editions />
        <Workshops />
        <Quote />
        <Runs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
