import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Month from '@/components/sections/Month';
import Services from '@/components/sections/Services';
import Switch from '@/components/sections/Switch';
import Year from '@/components/sections/Year';
import Cases from '@/components/sections/Cases';
import People from '@/components/sections/People';
import Faq from '@/components/sections/Faq';
import Fees from '@/components/sections/Fees';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Month />
        <Services />
        <Switch />
        <Year />
        <Cases />
        <People />
        <Faq />
        <Fees />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
