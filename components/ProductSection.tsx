import React from 'react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';
import { Product } from '../types';
import { ArrowUpRight } from 'lucide-react';

const products: Product[] = [
  {
    id: 'p1',
    name: 'BODY KIT AERO',
    price: 'ASK', // Hidden in UI
    rawPrice: 0,
    category: 'EXTERIOR',
    imageSrc: '/s14.jpg' 
  },
  {
    id: 'p2',
    name: 'CUSTOM INTERIOR PARTS',
    price: 'ASK', // Hidden in UI
    rawPrice: 0,
    category: 'INTERIOR',
    imageSrc: '/muffler.jpg'
  },
  {
    id: 'p3',
    name: 'PET APPAREL (FOR DOGS & CATS)',
    price: 'ASK', // Hidden in UI
    rawPrice: 0,
    category: 'PET LIFESTYLE',
    imageSrc: '/wheel.jpg'
  },
  {
    id: 'p4',
    name: 'KROSS GARAGE OFFICIAL APPAREL',
    price: 'ASK', // Hidden in UI
    rawPrice: 0,
    category: 'APPAREL',
    imageSrc: '/wing.jpg'
  }
];

export const ProductSection: React.FC = () => {
  return (
    <section className="bg-black py-24 px-4 md:px-12 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8"
        >
          <div>
            <h2 className="text-4xl md:text-6xl text-white font-bold uppercase tracking-tight">
              Selected <span className="text-purple-600">Works</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-neutral-500 tracking-widest text-sm uppercase">Curated Collections</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative cursor-pointer flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-900 border border-white/5 relative mb-6">
                <ImageWithFallback
                  src={product.imageSrc}
                  alt={product.name}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                
                {/* Overlay Grid on Hover */}
                <div className="absolute inset-0 bg-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                
                {/* Tech Corner Markers */}
                <div className="absolute top-0 left-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[10px] text-white font-mono bg-black/50 px-1">REF: {product.id.toUpperCase()}</span>
                </div>
                
                {/* Arrow Icon on Hover */}
                <div className="absolute bottom-4 right-4 bg-purple-600 text-white p-2 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Text Container - Centered vertical layout for cleaner look without price */}
              <div className="flex flex-col items-start gap-2 relative">
                {/* Decorative left line */}
                <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-purple-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                
                <div className="group-hover:translate-x-3 transition-transform duration-300">
                    <p className="text-purple-500 text-xs font-bold tracking-[0.2em] mb-2 uppercase flex items-center gap-2">
                        <span className="w-2 h-2 bg-purple-900 rounded-full inline-block"></span>
                        {product.category}
                    </p>
                    <h3 className="text-white text-2xl md:text-3xl font-medium tracking-wide uppercase leading-tight group-hover:text-white transition-colors">
                        {product.name}
                    </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};