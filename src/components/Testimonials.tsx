import { ArrowRight, ClipboardCheck, Compass, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card3DTilt } from './Card3DTilt';

const expectations = [
  {
    title: 'Clear project scope',
    description:
      'Start with your business goals, audience, service area and budget. Agree on the work and deliverables before implementation.',
    icon: Compass,
  },
  {
    title: 'Practical delivery',
    description:
      'Website, SEO, advertising and content tasks are planned around the requirements of the project, with progress explained along the way.',
    icon: ClipboardCheck,
  },
  {
    title: 'Transparent reporting',
    description:
      'Review completed work and the metrics that are actually available. Separate visits, enquiries and sales, and agree on sensible next steps.',
    icon: LineChart,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#07050C] text-white relative overflow-hidden w-full border-t border-white/10">
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-[#FF2E9A]/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 max-w-[1800px] mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-xl text-white text-xs font-bold uppercase tracking-widest">
            A straightforward working approach
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Clear Scope. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E9A] via-[#B026FF] to-[#06B6D4]">Useful Progress.</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-normal">
            Understand what will be done, how progress will be reviewed, and what the available data can — and cannot — tell you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {expectations.map((item) => {
            const Icon = item.icon;
            return (
              <Card3DTilt key={item.title} maxTilt={6} depth={16} className="h-full">
                <div className="bg-white/[0.035] backdrop-blur-2xl p-8 sm:p-10 rounded-[40px] border border-white/10 h-full shadow-2xl">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF2E9A]/15 border border-[#FF2E9A]/25 flex items-center justify-center text-[#FF7AC6] mb-7">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-bold text-white text-xl tracking-tight mb-4">{item.title}</h3>
                  <p className="text-white/70 text-base leading-relaxed font-normal">{item.description}</p>
                </div>
              </Card3DTilt>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/our-works"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-bold text-sm transition-colors"
          >
            Explore our work
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
