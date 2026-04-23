import LeftSidebar from '@/components/LeftSidebar';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-screen-2xl px-6 py-12 font-sans md:px-12 md:py-16 lg:px-10 lg:py-0">
      <LeftSidebar />
      <div className="lg:ml-[420px]">
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </div>
    </main>
  );
}
