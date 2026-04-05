import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const ARTICLES = [
  {
    id: 'architecture-of-silence',
    title: "The Architecture of Silence in Modern Interface Design.",
    desc: "How reducing visual noise creates a space for cognitive clarity and emotional resonance in digital environments.",
    category: "Philosophy",
    date: "October 24, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfT5fKhJrERKI5SbF3kNpzZn9IRP79YTH1pHxJyxLEUjNPKZOLfnrDPPSVMWyusXQthRJ9atjGKj23JZvrGiYrw0HO6KmD_e6wwUg0UQqFYgGL9bNHvORVUaYICfJhrhcaWxzfgytiwQE5VI73XwlRgCs371edvBbsaWOpCH1fozqEH-z1mrihvhrbzSTe_-Bwr8uEDYwc9w8sd3P0wUaYEbHpa6St6unRbIOQ_mX7rsqNwmWiTqzZRsWav4jtupyuqseoAKmKBV3q",
    featured: true
  },
  {
    id: 'brutalist-tendencies',
    title: "Brutalist Tendencies.",
    desc: "The resurgence of raw materials and unyielding structures in the contemporary digital landscape.",
    category: "Design",
    date: "Oct 18, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv_XcWantxrZRok3DWBlYCjmnfN1MZSs0ym11jcn8ETczliWNx3_3jkKDXmeWgdjJYGUTLqRQzvEDorSw2mX64yIB3BtTfD5zfbL200Nu1F_zSsA5BK0ckjcVqFQgJOs2TtCeG1X092rdHDdiWfXSTgj2wPZUmCbK2m1BFXPbY3MWFl-X971iNPftQzVZqx991475wyFKjrAU3YmXYNO0Ov1L3bpkzHE12rfPpVC-F431MM_l1QIINCIW_OASqlXKRDXZN97hv-ZVZ",
    grid: 7
  },
  {
    id: 'analog-retreat',
    title: "The Analog Retreat.",
    desc: "Reclaiming focus through physical mediums in an increasingly ephemeral world.",
    category: "Writing",
    date: "Oct 12, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAI_keNv8GnqX1slIlct_HOO9CEkRGTXsqnC7WGcNL8aBdo4D6p819fkVo_VNlTu3mUq7KWbM87P3_6y4Nef482tZXeqt7y1FVnVMCHmkfJF7iYWWv6eWYXbRjNkAJ4tgBy2kRS9otbB_6NpCnL_rhk_A4szbvhOSdlmg5Kg4OXMuagLPQr4fsPJ7BOS-FXvKJ6mR8l0GAn_mC96TieFb8gnj9GSlH7QDdYXQMnlouWZkjqACXo-0LplC44PB9nLce8vFM3UWBqggIi",
    grid: 5
  },
  {
    id: 'augmented-senses',
    title: "Augmented Senses: The Next Frontier.",
    desc: "Exploring how spatial computing is redefining our relationship with physical distance and proximity.",
    category: "Technology",
    date: "Oct 05, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtVGAUaTPkZ9aACy2TaFMFu6hWsIIzw2PfPX2M8SZFETm79Co_FpJgZ9En43lIt1dHOUndaY_IwbHTGb8nYUXOwgAY_hT9RPM4P918Z7PyPC_Fr_SPIgngMaGbdCob0_NXDNa1fRdfbc_1Dyl_c4cH-XO4XxXIS19B1cJakfAa7VPm02C56RUV3puRqusZZ32yywnHUIGMVcAtyvXvHm3I25s2e6pu_OH_4ybf-3iMZ4HipeavpTapeslqPWwNacjiI5QZQ9FiGzUD",
    full: true
  },
  {
    id: 'tactile-integrity',
    title: "Tactile Integrity.",
    desc: "Why the weight and feel of everyday objects determine our lasting emotional connection to them.",
    category: "Craft",
    date: "Sep 28, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB53Wb-dFkCQyzzaDkDy7MbKsjEFMtkd79gWOPpsiRpOMYfaMDXFzaYYZVQ-HMckHGaC5ldw8XavBBBEapw9o68MFmxoq3z_HOynRWNTj6ZEf8bZSSABxI8Y66HNU-MRxm9BI4dAvN1MIrYkjCCr8MKBEfBjF-AnTNy4wRU78bXiQoW7ompOlpxTaPMvpYWwbCFI-aT4qEOYFK2k8rgmeeB4PjaVWXjFtQWHeVNcTa2dtAFzStov6b3ZAT9E31gdbpLORdz81oHaZUN",
    grid: 4
  },
  {
    id: 'morning-rituals',
    title: "Morning Rituals.",
    desc: "The science of starting slow to achieve maximum sustainable productivity throughout the day.",
    category: "Life",
    date: "Sep 22, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRJ0ZI55QVjzjBhvwm6Qo_1hjalKxUQrVl1F4-NZ1O-yeq-dDNYCiTxc6lForvWgX4S0yALV4Gp7Ma6r1GVwdtbfuo6RY4a5ZN8rLqvQ5HwzSIQgYLjIX6sTjQDlLHVm1F_f8hOv6Psj51-_f8TFf-c4GQXcFqsnmX7HP98XDccr5av0UJMDmUXntZvB9Cy6WXEpObzNSWXsRww5S4SmsAIZcbju7lNNCMSvQ-z9um1K5ytVwx6P4vL1gdvchItLVZzdDDByoOCdBD",
    grid: 4
  },
  {
    id: 'beyond-horizon',
    title: "Beyond the Horizon.",
    desc: "Speculative thoughts on the role of curiosity in an era of algorithmic certainty.",
    category: "Future",
    date: "Sep 15, 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_7W_yc8_z_l5MaUp17bLSFd1M1V8TdfApCFvBPYkOipyjRSdAS1ekvgMQEx8_gRnTSOPlJT7Cc-aqffyDXpvGWwDOCxIvYcSgFtg3dPkxWg1lmCMHt43nzClL_p5SeRnq2-r2LmYuzZ6tExRdHtt5T8yZM13TvI962mfJcpNCnDAV6OCtp_VdAQ2LN91Ppdx8d76NFH9wlsRxAVeQu31qtgQHj18ilu4qhjIj2H_pMVJyfVpKxPqidhKncZAyYJTgiJL0hyhdn923",
    grid: 4
  }
];

export default function Articles() {
  return (
    <div className="pt-32 pb-24">
      <header className="max-w-7xl mx-auto px-6 md:px-8 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary mb-4 block">Archive</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-on-surface leading-[1.1]">
              The Journal of Measured Intent.
            </h1>
          </div>
          <div className="md:w-1/3 text-on-surface-variant leading-relaxed">
            Explore our curated collection of essays and insights, where every word is chosen with precision and every image tells a deeper story.
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 md:px-8 mb-24">
        <Link to={`/article/${ARTICLES[0].id}`} className="group relative flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-3/5 overflow-hidden rounded-xl bg-surface-container-low">
            <img src={ARTICLES[0].image} alt={ARTICLES[0].title} className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
          </div>
          <div className="w-full md:w-2/5 pr-0 md:pr-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-[10px] font-bold tracking-wide text-primary uppercase">{ARTICLES[0].category}</span>
              <span className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-widest">{ARTICLES[0].date}</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-on-surface mb-6 leading-tight group-hover:text-primary transition-colors">{ARTICLES[0].title}</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">{ARTICLES[0].desc}</p>
            <div className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all">Read full article <ArrowRight size={18} /></div>
          </div>
        </Link>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        {ARTICLES.slice(1, 3).map((article) => (
          <Link key={article.id} to={`/article/${article.id}`} className={`md:col-span-${article.grid} bg-surface-container-low rounded-xl overflow-hidden group border border-outline-variant/10`}>
            <div className="h-[400px] overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant/40">{article.category}</span>
                <span className="text-[10px] text-on-surface-variant/40">•</span>
                <span className="text-[10px] text-on-surface-variant/40 font-bold uppercase tracking-widest">{article.date}</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-on-surface mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{article.desc}</p>
            </div>
          </Link>
        ))}

        <Link to={`/article/${ARTICLES[3].id}`} className="md:col-span-12 mt-12 bg-surface-container rounded-xl p-12 flex flex-col md:flex-row items-center gap-12 group border border-outline-variant/10">
          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">{ARTICLES[3].category}</span>
              <span className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-widest">{ARTICLES[3].date}</span>
            </div>
            <h3 className="text-4xl font-bold tracking-tighter text-on-surface mb-6 group-hover:text-primary transition-colors">{ARTICLES[3].title}</h3>
            <p className="text-xl text-on-surface-variant leading-relaxed mb-8">{ARTICLES[3].desc}</p>
            <div className="h-1 w-12 bg-primary group-hover:w-24 transition-all duration-500" />
          </div>
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg">
            <img src={ARTICLES[3].image} alt={ARTICLES[3].title} className="w-full h-[350px] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
        </Link>

        {ARTICLES.slice(4).map((article) => (
          <Link key={article.id} to={`/article/${article.id}`} className="md:col-span-4 bg-surface-container-low rounded-xl overflow-hidden group border border-outline-variant/10">
            <div className="h-[250px] overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0" referrerPolicy="no-referrer" />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant/40">{article.category}</span>
                <span className="text-[10px] text-on-surface-variant/40">•</span>
                <span className="text-[10px] text-on-surface-variant/40 font-bold uppercase tracking-widest">{article.date}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-on-surface mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{article.desc}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
