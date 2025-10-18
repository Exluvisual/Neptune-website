
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Play } from "lucide-react";

export const Portfolio = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const portfolioItems = [
    {
      image: "/lovable-uploads/53d7e84f-f24d-4108-b1b7-c6f6c93f3f34.png",
      title: "Beast Headphones",
      description: "Premium 3D product visualization showcasing sleek design and materials",
      videoUrl: "https://www.youtube.com/embed/WdXnLmHcM9w"
    },
    {
      image: "/lovable-uploads/f5e3c1c1-02f8-4d76-a6a2-c06aee76189c.png",
      title: "Eco Bottle",
      description: "Sustainable product visualization with dramatic lighting and textures",
      videoUrl: "https://www.youtube.com/embed/0IuC8iyoQwk"
    },
    {
      image: "/lovable-uploads/e826f5de-5d3a-40f4-8c64-3660df08df82.png",
      title: "3D abstract Logo reveal",
      description: "Stunning 3D animated logo reveal with abstract geometric elements and dynamic lighting effects",
      videoUrl: "https://www.youtube.com/embed/2nUEtroT0jc"
    },
    {
      image: "/lovable-uploads/8f545c2b-b355-4395-a88e-a69c43bc4373.png",
      title: "Jizo Speaker",
      description: "High-end audio device visualization with premium material rendering",
      videoUrl: "https://www.youtube.com/embed/Dy1Vl_IMO_s"
    }
  ];

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore our latest 3D visualizations and motion graphics projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 cursor-pointer">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/50 rounded-full p-4">
                      <Play className="w-8 h-8 text-cyan-400 fill-cyan-400" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl w-full bg-black border-gray-800">
                <DialogTitle className="sr-only">{item.title}</DialogTitle>
                <DialogDescription className="sr-only">{item.description}</DialogDescription>
                <div className="aspect-video w-full">
                  <iframe
                    src={item.videoUrl}
                    title={item.title}
                    className="w-full h-full rounded-lg"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-4">
                  <h3 className="text-2xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};
