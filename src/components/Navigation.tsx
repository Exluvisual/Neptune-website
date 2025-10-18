import { useState } from "react";
import { Menu, X } from "lucide-react";
export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
    setIsOpen(false);
  };
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold text-cyan-400 glow-text">
            NEPTUNE<span className="text-white"> DIGITAL</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {["Home", "Services", "Portfolio", "About", "Contact"].map(item => <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 relative group">
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </button>)}
          </div>

          <button className="md:hidden text-cyan-400" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && <div className="md:hidden py-4 space-y-4 border-t border-cyan-500/20">
            {["Home", "Services", "Portfolio", "About", "Contact"].map(item => <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="block text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                {item}
              </button>)}
          </div>}
      </div>
    </nav>;
};