import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Coffee, Globe, ArrowRight, Terminal, Users, AtSign } from 'lucide-react';

const IMAGES = {
  portrait: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkTxsBr0sA-To4Li4eOo3m7lz3m8XZQFAzGzJ3oVG8KCqF0fHNuR0_9FshgbdXxYNxubMjz844hcNXq1QTuclf6hVYv56UkojX9_Arh5mQTcMY27DWSVNkVh4mxf9k6qMM_YNiJ83I2GtQlldWvyhsIee_NNuIGfvgJ2PTEZ0Tvlfl7-lbBcgPWdgsbMbPdkkPILAfgcZ2H2_vwjxYZnQB4rdK98YMHj3dYCgwLaec6rmfhnfhXla6xcG1q2_wDlCLW9qjPCz1Df7h",
  studio: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-dVkRkgt-rmL1L6RxSQp_MvbbStBHJ60x2D9fiTNzWnKGEDh15QzwsEwOT70ssQJTjTD0OZAa-ABfHGYawv0QTTg-nUvzO89XuqpMxlzsZB9uN-jv10Cyocm8E7Q7aGjCNKM5_1uhwp0LGQPo5rSMcRFAh4pHnLc1li4WtYYWx3eaSukvKZonBbfGi0w5Oc5o8U2BSaRgE_fNszeX48o8yylB7HNkukW0yq3wfWp7TfkKqEURE3fU9ihSDIzkH7ZKXnrheBfGpr1E"
};

export default function About() {
  return (
    <div className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-end mb-32">
        <div className="md:col-span-7">
          <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase mb-6 block">The Visionary</span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-on-surface mb-8">
            Curation <br/> as an <span className="text-primary-container">Art Form.</span>
          </h1>
          <p className="text-on-surface-variant max-w-xl leading-relaxed text-xl font-light">
            I am a digital architect and writer focused on the intersection of intentional design and functional simplicity. Through The Curator, I explore how we can live better by owning less and experiencing more.
          </p>
        </div>
        <div className="md:col-span-5 relative group">
          <div className="aspect-[4/5] overflow-hidden rounded-xl">
            <img src={IMAGES.portrait} alt="Portrait" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-8 rounded-xl shadow-2xl shadow-on-surface/5 max-w-[240px]">
            <p className="text-[10px] font-bold text-on-surface mb-1 uppercase tracking-widest">CURRENTLY</p>
            <p className="text-sm text-on-surface-variant leading-snug">Design Lead at Studio Minimal, based in Copenhagen.</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-bold tracking-tight mb-6">The Journey</h2>
              <p className="text-on-surface-variant">A decade of refining digital experiences for global brands and independent creators.</p>
            </div>
            <div className="md:w-2/3 space-y-12">
              {[
                { year: "2024", title: "The Curator", desc: "Launched a digital platform focused on intentional reduction in technology and lifestyle. Reaching 50k+ monthly readers." },
                { year: "2021", title: "Lead Product Designer", desc: "Spearheaded the design system for a Series B fintech startup, reducing design-to-development friction by 40%." },
                { year: "2018", title: "Creative Director", desc: "Managed a multidisciplinary team of 12 at Nova Agency, winning 3 Webby Awards for editorial storytelling." }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className={`font-bold text-xl leading-none pt-1 ${i === 0 ? 'text-primary' : 'text-primary/40'}`}>{item.year}</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-on-surface-variant leading-relaxed max-w-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="py-32 max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight">Beyond the Screen</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between group overflow-hidden border border-outline-variant/10">
            <div>
              <BookOpen className="text-primary mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">Bibliophilia</h3>
              <p className="text-on-surface-variant">Collector of rare design manifestos and 20th-century philosophy texts.</p>
            </div>
            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-bold text-primary flex items-center gap-2 uppercase tracking-widest">VIEW ARCHIVE <ArrowRight size={14} /></span>
            </div>
          </div>
          <div className="md:col-span-2 bg-surface-container-high rounded-xl overflow-hidden relative group h-64">
            <img src={IMAGES.studio} alt="Studio" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent p-8 flex items-end">
              <p className="text-white font-bold">Studio Aesthetics</p>
            </div>
          </div>
          <div className="md:col-span-1 bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/15">
            <Coffee className="text-primary mb-4" size={24} />
            <h4 className="font-bold mb-2">Single Origin</h4>
            <p className="text-xs text-on-surface-variant">Deeply obsessed with the chemistry of V60 brewing.</p>
          </div>
          <div className="md:col-span-1 bg-primary text-on-primary rounded-xl p-6 flex flex-col justify-center items-center text-center">
            <Globe className="mb-2" size={32} />
            <p className="text-2xl font-black">24</p>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Countries Explored</p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-4xl mx-auto px-6 md:px-8 text-center pb-32">
        <div className="bg-surface-container-lowest rounded-full p-2 pl-8 flex items-center justify-between shadow-2xl shadow-on-surface/5 border border-outline-variant/10">
          <p className="font-bold text-on-surface-variant hidden md:block">Let's build something intentional.</p>
          <div className="flex gap-2">
            <button className="p-3 bg-surface-container-high rounded-full hover:bg-primary hover:text-on-primary transition-all duration-300"><Terminal size={18} /></button>
            <button className="p-3 bg-surface-container-high rounded-full hover:bg-primary hover:text-on-primary transition-all duration-300"><Users size={18} /></button>
            <button className="p-3 bg-surface-container-high rounded-full hover:bg-primary hover:text-on-primary transition-all duration-300"><AtSign size={18} /></button>
            <button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-full font-bold transition-all ml-4">Contact</button>
          </div>
        </div>
      </section>
    </div>
  );
}
