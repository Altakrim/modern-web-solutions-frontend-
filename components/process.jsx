export default function Process() {
  const steps = [
    {
      number: "01",
      icon: "💬",
      title: "Discovery",
      subtitle: "Client এর idea বুঝা",
      details: ["Business goal বুঝা", "Target audience research", "Requirement collect", "UI Idea"],
      color: "from-cyan-500 to-blue-500",
    },
    {
      number: "02",
      icon: "📐",
      title: "Planning & Wireframe",
      subtitle: "Website structure plan করা",
      details: ["Layout sketch", "Page structure", "User flow", "Mobile-first planning"],
      color: "from-blue-500 to-indigo-500",
    },
    {
      number: "03",
      icon: "🎨",
      title: "UI/UX Design",
      subtitle: "Website এর সুন্দর design তৈরি",
      details: ["Modern UI design", "Color system", "Typography", "Responsive design"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      number: "04",
      icon: "💻",
      title: "Development",
      subtitle: "Coding শুরু",
      details: ["Next.js", "React", "Tailwind CSS", "Fast performance", "Clean code"],
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "05",
      icon: "✅",
      title: "Testing & Optimization",
      subtitle: "সব device এ check করা",
      details: ["Mobile responsive test", "Speed optimization", "Bug fixing", "SEO basics"],
      color: "from-pink-500 to-red-500",
    },
    {
      number: "06",
      icon: "🚀",
      title: "Launch & Support",
      subtitle: "Website live করা",
      details: ["Deploy to Vercel", "Domain connect", "Maintenance support", "Future updates"],
      color: "from-red-500 to-orange-500",
    },
  ];

  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 shadow-lg backdrop-blur-sm mb-6">
            <span>How We Work</span>
            <span className="rounded-full bg-cyan-500/20 px-2 py-1 text-xs">6 Steps</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            From Idea to Launch
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A streamlined process focused on quality, speed, and modern user experience.
          </p>
        </div>

        {/* Zigzag Timeline */}
        <div className="space-y-12 relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-purple-500 to-orange-500 transform -translate-x-1/2 hidden lg:block" />

          {steps.map((step, index) => (
            <div key={step.number} className={`flex gap-8 items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              {/* Card Content */}
              <div className="w-full lg:w-5/12">
                <div className={`group relative rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1`}>
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-lg font-bold text-white shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-4">{step.subtitle}</p>
                  
                  {/* Details List */}
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition-all duration-300 pointer-events-none" />
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden lg:flex w-2/12 justify-center">
                <div className="relative w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 shadow-lg shadow-cyan-500/50 z-20 border-4 border-slate-900" />
              </div>

              {/* Empty Space */}
              <div className="hidden lg:block w-5/12" />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-slate-400 mb-6">Ready to start your project?</p>
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
