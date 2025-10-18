
export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pattern-grid">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan-500/5 to-transparent rounded-full"></div>
        
        {/* Additional pattern overlays */}
        <div className="absolute top-0 left-0 w-full h-full pattern-diagonal opacity-30"></div>
        <div className="absolute top-1/4 right-1/4 w-32 h-32 pattern-dots opacity-50"></div>
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 pattern-dots opacity-40"></div>
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 glow-text">
            NEPTUNE
          </span>
          <br />
          <span className="text-white">DIGITAL</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in delay-500">
          Crafting exceptional 3D visuals, motion graphics & VFX
          <br />
          <span className="text-cyan-400">from the heart of Tanzania</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in delay-1000">
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/25"
          >
            View Our Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500 hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </button>
        </div>

        {/* Floating geometric elements */}
        <div className="absolute top-10 right-10 w-4 h-4 border-2 border-cyan-400 rotate-45 animate-bounce delay-300"></div>
        <div className="absolute bottom-20 left-20 w-6 h-6 border-2 border-blue-400 rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-ping delay-1000"></div>
      </div>
    </section>
  );
};
