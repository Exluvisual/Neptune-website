
import kilimanjaroDigital from "@/assets/kilimanjaro-digital.jpg";

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Neptune Digital</span>
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Based in the vibrant creative landscape of Tanzania, Neptune Digital stands at the forefront of 3D visualization, motion graphics, and visual effects. We are a passionate team of digital artists and technologists who believe in the power of visual storytelling.
              </p>
              <p>
                Our mission is to bridge the gap between imagination and reality, creating stunning visual experiences that captivate audiences and drive results for our clients. From product visualizations to architectural renderings, from animated logos to cinematic VFX, we bring ideas to life with precision and artistry.
              </p>
              <p>
                With cutting-edge technology and an unwavering commitment to quality, we've established ourselves as Tanzania's premier digital creative studio, serving clients both locally and internationally.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">50+</div>
                <div className="text-sm text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">25+</div>
                <div className="text-sm text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">5+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 rounded-2xl border border-cyan-500/30 overflow-hidden relative group hover-scale">
              <img 
                src={kilimanjaroDigital}
                alt="Mount Kilimanjaro with digital technology elements"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-xl font-semibold mb-1">Creative Excellence</div>
                <div className="text-cyan-400">Inspired by Tanzania</div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 border-2 border-cyan-400 rotate-45"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-cyan-400 rounded-full opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
