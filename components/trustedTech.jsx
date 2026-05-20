export default function TrustedTech() {
  const technologies = [
    { name: "React", icon: "⚛️", description: "UI Library" },
    { name: "Next.js", icon: "▲", description: "React Framework" },
    { name: "Tailwind CSS", icon: "🎨", description: "Utility CSS" },
    { name: "JavaScript", icon: "⚙️", description: "Programming" },
    { name: "Node.js", icon: "🟢", description: "Backend" },
    { name: "MongoDB", icon: "🍃", description: "Database" },
    { name: "TypeScript", icon: "📘", description: "Type Safety" },
    { name: "Git", icon: "🔗", description: "Version Control" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted Technologies
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We use industry-leading tools and frameworks to build modern, 
            scalable, and performant web applications.
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group p-6 bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {tech.icon}
              </div>

              {/* Tech Name */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {tech.name}
              </h3>

              {/* Description */}
              <p className="text-gray-600 group-hover:text-blue-600 transition-colors duration-300">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Ready to build something amazing?
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
