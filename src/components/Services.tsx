
import { Layers3, Video, Monitor } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: <Layers3 className="w-12 h-12" />,
      title: "3D Modeling & Animation",
      description: "Stunning 3D visuals and animations that bring your ideas to life with photorealistic detail and smooth motion."
    },
    {
      icon: <Video className="w-12 h-12" />,
      title: "Motion Graphics",
      description: "Dynamic motion graphics that captivate audiences and communicate your message with style and impact."
    },
    {
      icon: <Monitor className="w-12 h-12" />,
      title: "Visual Effects",
      description: "Professional VFX solutions for film, commercials, and digital content that push creative boundaries."
    }
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We specialize in creating cutting-edge digital experiences that merge artistry with technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="text-cyan-400 mb-6 group-hover:text-cyan-300 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
