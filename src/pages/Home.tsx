import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const IMAGES = {
  portrait: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9BUz8P6gHSvlPCPRU8h55UxmXwdAbQRGlhZppvxxoX-oxCf6sbv14mj8LdJ7AoZTdRWSqSIvBgAg3gzo8NsMuJcndsqrefOX0E5VJ4tHkq_FEJcCB2Hmnh14pC0MEQ1_FRl2UqiDXsguZW4U44kqHH7skyL-e5zSDmN5L6Gdv6MZ3JkU9Y_PGTeC2-F6yVQ_3f2EyH99dlkTXZCoo_jkulEQLr4bp0I90NjuF5Kiw9zlrvRvsCrvibOvYM490F03oP31Nx8WFd4Up",
  featured: "https://lh3.googleusercontent.com/aida-public/AB6AXuASH00OT15hXChXMzFGBcS3oHqUzRDBkpFOdyxwpKUc1jzTweM_NU-GoaJ2hA9EpkPOMQpa_XjsnVpPsO4WgQ0wKExsn4uvtqCy6E48Ctva2w1zNZHqOmD60iJTYrTPhsGIKNnzPVHVEkF_qMN-5i5JML4Zoz-aUSmjQLTachrkdEquyCWNQSGXW-0KwduIslOcDoTJueTlOdtEVFu8REqwl4GVT7fc8Qi-_2M-KEYasewURpsd6PvHR8yNqTAdCQjuUKGQh9BOL8Xe",
  small1: "https://lh3.googleusercontent.com/aida-public/AB6AXuDF-VDAUAHaDKCwo-P9nr4j3OLEZRJmDrCpwCr5wYw0r5l7rNZAUcVioS5a7kkmiJlbtWLO-WFxbWfRS6id-kUIu8KzxD8mIHGjaaiVK2i2fN0Lut_BDaTtpPXAhNozus_G14CQRC0qEo4o9YC11LTTkM5kZM-Xw_0Bm1ggBIbYClRlCoLIQ9bj-uCpX0by29REgyaySngb8iwyYXD_flmrBuGDpaIa2ybeaJUxN06byEyru0UYwV8QTdZA4JGABgwguh01DpNAg1Gv",
  small2: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2XmGXHzIDGel2T2JktuP8BsLC_b7imOINjeQ3yMUCqf4XvgiyLnowhLnUgHaVZFhnVjmT94ABFc8xtxMjjYL6B_1UMBfJtBLKPA9PpMeJXpExgKnrnoqF0_dqXhRj32siZaiVNn1hvKDAIfP2H3lqlTWl-nKf7TjGclBLLpQhjsFTv02qYIhUxPBA1UVO5X4xqa6791aKBi6aKcl4Q5cD5bUR1OQvpu8sLJzqThdIZRj9FKPYzMSM6LzZeg2zATwWqM3_u_ZqkUYP",
  author: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_ucmJUpg6hXXw2aKvurQ_3StIUsZdmqZ62P8GmRGiYGbZKrtzUxLPNstfu8uFVdNCbcYN8M9biOwyyYJGETbPQaECWmCElFfrTC0lSIe-X8SR_eUu3PXFpydAUTUP8JXShshkyRej9poA64UgE_i8RbPCvgwr8LqGIG5YmQi2Kw6193USYB6AOmNDNPdmFKMfD6TivHun86xB1HpiS8Ky-bWMU9ggjK-Reh_tyPSgOlyTY0SMEnDJwKFbdTZ07LP0wPPdGIUW0URq"
};

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 z-10"
          >
            <span className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] text-primary uppercase bg-primary-fixed/30 rounded-full">
              EST. 2024
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-on-surface tracking-tighter leading-[0.9] mb-8">
              The Art of <br/>
              <span className="text-primary italic">Digital Intent.</span>
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed mb-10 font-light">
              Exploring the intersection of high-end design, editorial precision, and the quiet spaces between pixels.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button className="px-8 py-4 bg-primary text-on-primary rounded-full font-semibold hover:opacity-90 transition-all transform active:scale-95 shadow-lg shadow-primary/20">
                Read Journal
              </button>
              <Link to="/about" className="flex items-center gap-2 text-primary font-medium group">
                About Me
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10 group">
              <img 
                src={IMAGES.portrait} 
                alt="Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-on-surface mb-2">Featured Articles</h2>
              <p className="text-on-surface-variant/60 text-xs font-bold tracking-widest uppercase">Curated Insights from the archive</p>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline/10 text-on-surface hover:bg-surface-container-highest transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-full border border-outline/10 text-on-surface hover:bg-surface-container-highest transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Main Featured Card */}
            <Link to="/article/minimalist-workspaces" className="md:col-span-8 group">
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden p-6 transition-all duration-500 hover:shadow-xl hover:shadow-on-surface/5">
                <div className="aspect-[16/9] rounded-lg overflow-hidden mb-8">
                  <img 
                    src={IMAGES.featured} 
                    alt="Featured" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="max-w-2xl">
                  <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-4 block">Aesthetics • 12 Min Read</span>
                  <h3 className="text-3xl font-bold text-on-surface leading-snug group-hover:text-primary transition-colors mb-4">
                    The Psychology of Minimalist Workspaces: Why Less is More
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed mb-6">
                    How our physical environment dictates our cognitive load and the neurological benefits of curated reduction in the home office.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden">
                      <img src={IMAGES.author} alt="Author" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="text-sm font-medium text-on-surface">By Julian Vossen</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Side Grid */}
            <div className="md:col-span-4 flex flex-col gap-8">
              <Link to="/article/digital-sobriety" className="group">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden p-6 transition-all duration-500 hover:shadow-xl hover:shadow-on-surface/5">
                  <div className="aspect-video rounded-lg overflow-hidden mb-6">
                    <img 
                      src={IMAGES.small1} 
                      alt="Article" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">Technology</span>
                  <h4 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">Digital Sobriety in 2024</h4>
                </div>
              </Link>
              <Link to="/article/weight-of-words" className="group">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden p-6 transition-all duration-500 hover:shadow-xl hover:shadow-on-surface/5">
                  <div className="aspect-video rounded-lg overflow-hidden mb-6">
                    <img 
                      src={IMAGES.small2} 
                      alt="Article" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block">Typography</span>
                  <h4 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">The Weight of Words</h4>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-start-4 md:col-span-8 border-l-2 border-primary pl-12 py-4">
              <h2 className="text-4xl md:text-5xl font-light italic leading-tight text-on-surface mb-8">
                "Design is not just what it looks like and feels like. Design is how it <span className="text-primary font-bold">works</span>, but curation is why it <span className="text-primary font-bold">matters</span>."
              </h2>
              <cite className="text-xs font-bold tracking-[0.2em] uppercase text-on-surface-variant not-italic">— EDITORIAL MANIFESTO</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-surface-container-high rounded-3xl p-12 md:p-24 overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-6">Stay Curated.</h2>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                Join 12,000+ subscribers who receive our weekly editorial on design, technology, and intentional living.
              </p>
              <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="email@address.com" 
                  className="flex-grow bg-surface-container-lowest border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface"
                />
                <button className="px-10 py-4 bg-primary text-on-primary rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/10">
                  Subscribe
                </button>
              </form>
              <p className="mt-6 text-xs text-on-surface-variant/40">Zero spam. Weekly insights only.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
