import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Card } from './ui/card';

const ImageCarousel = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxwaHlzaW90aGVyYXB5fGVufDB8fHx8MTc1MzAzNzEzMHww&ixlib=rb-4.1.0&q=85",
      title: "Professional Massage Therapy",
      description: "Expert hands-on treatment for optimal recovery"
    },
    {
      url: "https://images.unsplash.com/photo-1706353399656-210cca727a33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxwaHlzaW90aGVyYXB5fGVufDB8fHx8MTc1MzAzNzEzMHww&ixlib=rb-4.1.0&q=85",
      title: "Chiropractic Excellence",
      description: "Specialized care for spinal health and alignment"
    },
    {
      url: "https://images.unsplash.com/photo-1645005512968-0c1fe99f0093?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwaHlzaW90aGVyYXB5fGVufDB8fHx8MTc1MzAzNzEzMHww&ixlib=rb-4.1.0&q=85",
      title: "Rehabilitation Therapy",
      description: "Comprehensive recovery programs tailored for you"
    },
    {
      url: "https://images.unsplash.com/photo-1595464144526-5fb181b74625?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZXF1aXBtZW50fGVufDB8fHx8MTc1MzAzNzEzOHww&ixlib=rb-4.1.0&q=85",
      title: "State-of-the-Art Equipment",
      description: "Advanced monitoring and diagnostic technology"
    },
    {
      url: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwZXF1aXBtZW50fGVufDB8fHx8MTc1MzAzNzEzOHww&ixlib=rb-4.1.0&q=85",
      title: "Precision Diagnostics",
      description: "Professional assessment tools for accurate treatment"
    },
    {
      url: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxtZWRpY2FsJTIwZXF1aXBtZW50fGVufDB8fHx8MTc1MzAzNzEzOHww&ixlib=rb-4.1.0&q=85",
      title: "Advanced Medical Technology",
      description: "Cutting-edge facilities for superior patient care"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#204080] mb-4">
            Our World-Class Facilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference of premium healthcare with our state-of-the-art equipment, 
            expert team, and patient-centered approach to wellness.
          </p>
        </div>

        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                  <div className="relative">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#204080]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-lg font-bold mb-2">{image.title}</h3>
                      <p className="text-sm text-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {image.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-[#204080] border-[#204080] hover:bg-[#204080] hover:text-white" />
          <CarouselNext className="text-[#204080] border-[#204080] hover:bg-[#204080] hover:text-white" />
        </Carousel>
      </div>
    </section>
  );
};

export default ImageCarousel;