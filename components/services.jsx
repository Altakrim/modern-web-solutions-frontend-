export default function Services() {
  const services = [
    {
      icon: "🚀",
      title: "Landing Page",
      description: "High-converting landing pages designed to capture leads and drive conversions with compelling copy and stunning visuals."
    },
    {
      icon: "🏢",
      title: "Business Website",
      description: "Professional business websites that showcase your company, build trust, and generate qualified leads from potential customers."
    },
    {
      icon: "🎨",
      title: "Portfolio Website",
      description: "Stunning portfolio websites to showcase your work, skills, and projects with modern design and smooth interactions."
    },
    {
      icon: "🛍️",
      title: "E-commerce Website",
      description: "Full-featured e-commerce platforms with secure payments, inventory management, and seamless shopping experiences."
    },
    {
      icon: "📊",
      title: "Admin Dashboard",
      description: "Powerful admin dashboards for data visualization, management, and analytics with real-time updates and insights."
    },
    {
      icon: "📱",
      title: "Responsive Redesign",
      description: "Modernize your existing website with responsive design, improved performance, and enhanced user experience across all devices."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver comprehensive web solutions tailored to your business needs. 
            From concept to launch, we create digital experiences that drive results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative z-10 p-8">
                {/* Icon */}
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#"
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 group/link"
                >
                  Learn More
                  <span className="ml-2 group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>

              {/* Bottom border accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Ready to bring your project to life?
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Get Your Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
