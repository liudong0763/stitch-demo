import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNNHlQBtzX8OpXF6NLm8inX9A44bijDeo-WjEyHQO-zCeaTMJMVyxSLn9kQXJlB0qlIBPzg1vQIsKXxyRmxMBH5-YXuhRGJlgqTwgtBFwtck_ru9XaHKuAUpLDVekY-D2Ek2N4Wcx10O9VlpnpVdrWe1WuBAYYUTlVMOCAbLVXEcgW040XJmfEtHYQUpIY65jst1TToiX9GqUh0MHqwHCKY-Gtv_e0kjY_3FCppBXNaicmQmd3WApzLczHVV5QmTPDU6Pg32c6GIM-",
  author: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0QJX8rFJ9W2X7D1tYMMBwPsL7gyOxW1lE6pVDmknmp29R1jZOj6EMw2wU0S0GHbiq5DE4mEdlyHxhOAB8nnv_YyQ34AdI-aFKi6DfOY6wGXxqXa6YjoiMtG6QSdVvTYveYBLcyl7uw9NRM93meyF1AVt3kZ3JCNr4iRUp2jqISVwkULMBOaCVr0yJi7BEEPRbYTAFyMnDeW3yIgI7sNQv91lu6OAblnHcIsytsFMXnybJTnZYD6rsOKTcBOu6gPsXQKGdKZzgRabK",
  content: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfrGQFFNWBoErqQyqg06cRluluOuG_phttqrpjDQX_7HdldyCoMACxmAU5XwnwchCss2_Yt7k1q8mmp_-iVX2jmDqGpSVnXmvuPLK5l0L2S0-8BDuj64nzaRaQCYN624IqDfMWKdBNXkpt62b_dDZysSDGgeNti2XI0oNvB05mL7rJx9cJARxaFzNWz0tf0_QbIz1IO_94fnyJlYc9CenCLU1CTwwtwyBf1u4LkSHk3J3gmAhMx-zKKtH2l74IS0FNAKIl7LhYgi65",
  rec1: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSeZPGCmpcmgaYIUAmOZ1SFUhEx4GYc5ZRGmVUNlUrfYo8zCD6W1ienyr7WY26GWg60z5sc7Ry02nP3CHmE2X5Ng7a77IMijgXn5maIiqpBrCyDJJZ4NLqtUGbXG2VhMgnCnkV-uqlXMZf3t5eFVFHLYoGyoXS-2PbHNKWWT0yeQh3gZVKFjUgFBM6jMwCOsLPOLBulSHHEiXT8_1dewiuuTkBJSUzpULsdbxBk10IyDWH8rj1CiCYLWtzUTEuV0__9Gtc4n_x0_j_",
  rec2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeNIv8jYENzt-XsnxKWF4z_2YXmOakFXj9jfOclh1KmFHmGbJuu8yFhY4XHazOvhbN_4e4mcxTL7xgra8jycscR77dP-MLc90qC_CXyA13i38twMcTq4di3TLOrof3mW86G6Hj_Ff1Ejwf8xcQu4OjxrN7C41BBKK0BtplIFxrmyEaHCio1w4PgV9CEPbk6opdvPMjgDWacT17b1Y3UAX-J4WKAYpRrbCjImVAh21nHoBZQIjZx-gFsCJBox1WksRSbu40Ao8qIuf9",
  rec3: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8oNyD1l1thrsYX0FN_6iqygbVJNol6Sttue6Df5r_4dOIXJNGydPTX8P1AlwF1ri701y4R1lpO3AHSZyaz1WUSZ18m__KRC-IzRuZja1pYXtxhfrm6Ed0EHN3kt-aQPLdETj5-0mHYCg3BX2Jgdszu22VGyfvS7tF9sImCGRGvFUVVag8mUFvb8pgx6227ugqY1vbcbZnQtEM07edtmNqnPDYFsZK32HMUI05oVqFgrHAQBoWJMfJcm7nLho6VRW6I9dXnK9W5qm7"
};

export default function ArticleDetail() {
  const { id } = useParams();

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <header className="relative w-full h-[70vh] flex items-end overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.hero} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 pb-20 w-full">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">Design Philosophy</span>
              <span className="text-on-surface/40 text-sm font-medium">12 Min Read</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface mb-8 leading-[1.05]">
              The Subtle Art of <br/><span className="text-primary">Intentional Reduction.</span>
            </h1>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-container-high">
                <img src={IMAGES.author} alt="Author" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="text-on-surface font-semibold">Julian Thorne</p>
                <p className="text-on-surface/40 text-[10px] uppercase tracking-[0.2em] font-bold">Lead Curator</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content Grid */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-12 gap-12 py-24">
        <aside className="hidden lg:block col-span-2 py-4">
          <div className="sticky top-32 space-y-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/30 mb-4">Published</h4>
              <p className="text-on-surface font-medium">October 24, 2024</p>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/30 mb-4">Share</h4>
              <div className="flex flex-col gap-4">
                <button className="text-primary hover:opacity-70 transition-opacity flex items-center gap-2 text-sm font-medium"><Twitter size={16} /> Twitter</button>
                <button className="text-primary hover:opacity-70 transition-opacity flex items-center gap-2 text-sm font-medium"><Linkedin size={16} /> LinkedIn</button>
                <button className="text-primary hover:opacity-70 transition-opacity flex items-center gap-2 text-sm font-medium"><LinkIcon size={16} /> Copy Link</button>
              </div>
            </div>
          </div>
        </aside>

        <article className="col-span-12 lg:col-span-8 lg:col-start-4">
          <div className="space-y-12 text-on-surface/80">
            <p className="text-2xl leading-relaxed font-light italic">
              In an era defined by constant noise, the loudest statement a designer can make is one of silence. We are not just removing elements; we are curating the user's focus through the discipline of subtraction.
            </p>
            <p className="text-xl leading-relaxed">
              Most digital experiences suffer from "The Accumulation Trap." We believe that more features, more buttons, and more signals lead to a better product. However, as the canvas becomes crowded, the value of each individual element diminishes. This is where the philosophy of intentional reduction becomes a competitive advantage.
            </p>
            
            <h2 className="text-3xl font-bold tracking-tight text-on-surface mt-16 mb-8">1. The Architecture of White Space</h2>
            <p className="text-xl leading-relaxed">
              White space is not "empty." It is a structural component as vital as the typography or the imagery. When we give an element room to breathe, we are assigning it hierarchy. In the Editorial Precision Framework, we use asymmetrical margins to create a sense of professional movement. It stops the eye from becoming lazy.
            </p>

            <blockquote className="relative py-12 px-8 my-16 bg-surface-container-low rounded-xl overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
              <p className="text-4xl font-bold tracking-tight text-on-surface leading-tight">
                "Good design is as little design as possible. Less, but better — because it concentrates on the essential aspects."
              </p>
              <cite className="block mt-6 text-on-surface/50 font-semibold not-italic uppercase text-xs tracking-widest">— Dieter Rams</cite>
            </blockquote>

            <figure className="my-16 space-y-4">
              <div className="rounded-xl overflow-hidden border border-outline-variant/15">
                <img src={IMAGES.content} alt="Content" className="w-full h-auto" referrerPolicy="no-referrer" />
              </div>
              <figcaption className="text-sm text-center text-on-surface/40 italic">The harmony of silence in modern architectural spaces.</figcaption>
            </figure>

            <h2 className="text-3xl font-bold tracking-tight text-on-surface mt-16 mb-8">2. Tonal Hierarchy Over Structural Lines</h2>
            <p className="text-xl leading-relaxed">
              Lines create visual friction. They are the scaffolding that designers use when they don't trust their layout. By using a series of stacked, physical layers—shifting from `surface` to `surface-container-low`—we create natural lift. It mimics how light falls on paper.
            </p>
          </div>

          <div className="mt-24 pt-12 border-t border-outline-variant/15 flex flex-wrap gap-3">
            {['Design Systems', 'Minimalism', 'Editorial', 'UX Strategy'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-surface-container-high rounded-full text-[10px] font-bold uppercase tracking-widest text-on-surface/60">{tag}</span>
            ))}
          </div>
        </article>
      </main>

      {/* Recommendations */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Continue Curating</h2>
              <p className="text-on-surface/50 font-medium">Hand-picked articles for your afternoon.</p>
            </div>
            <Link to="/articles" className="text-primary font-bold flex items-center gap-2 group transition-all">
              View Archive <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "The Digital Bauhaus: Crafting Logic in Pixels", cat: "Processes", img: IMAGES.rec1 },
              { title: "The Weight of Aluminum", cat: "Hardware", img: IMAGES.rec2 },
              { title: "Shadows are the New Borders", cat: "Theory", img: IMAGES.rec3 }
            ].map((rec, i) => (
              <Link key={i} to="#" className="group block bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-on-surface/5 transition-all duration-500">
                <div className="h-64 overflow-hidden">
                  <img src={rec.img} alt={rec.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">{rec.cat}</p>
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-tight mb-2">{rec.title}</h3>
                  <p className="text-on-surface/40 text-sm line-clamp-2">Exploring depth through light simulation rather than structural lines.</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
