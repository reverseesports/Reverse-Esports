import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Star, ArrowRight } from 'lucide-react';

const products = [
  { id: 1, name: 'Pro Jersey 2026', price: '$65.00', category: 'Apparel', image: 'https://images.unsplash.com/photo-1571945153237-4929e783ee4a?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: 'Elite Hoodie', price: '$85.00', category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: 'Reverse Snapback', price: '$35.00', category: 'Accessories', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: 'Gaming Mousepad XL', price: '$45.00', category: 'Gear', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800' },
  { id: 5, name: 'Performance Joggers', price: '$75.00', category: 'Apparel', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: 'Team Flag', price: '$25.00', category: 'Accessories', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800' },
];

export const Shop = () => {
  return (
    <div className="pt-32">
      <Section>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <Badge className="text-brand-blue">Official Gear</Badge>
            <h1 className="text-5xl md:text-8xl font-black">THE SHOP</h1>
            <p className="text-white/50 max-w-xl text-lg">
              Rep the brand. High-performance apparel and accessories designed for the elite.
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" size="md">
              Cart (0)
            </Button>
          </div>
        </div>

        {/* Featured Collection */}
        <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 mb-20 group">
          <img 
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=2000" 
            alt="Featured Collection" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/40 to-transparent" />
          <div className="absolute inset-y-0 left-0 p-12 flex flex-col justify-center max-w-xl space-y-6">
            <Badge className="bg-brand-purple border-brand-purple/30">New Arrival</Badge>
            <h2 className="text-4xl md:text-6xl font-black">2026 PRO <br />COLLECTION</h2>
            <p className="text-white/70">Engineered for comfort. Built for competition. The official 2026 team kit is here.</p>
            <Button size="lg" variant="primary">Shop Collection</Button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 mb-6 bg-brand-gray">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                    <Heart size={18} />
                  </button>
                  <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                    <ShoppingCart size={18} />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                  <Button variant="primary" className="w-full">Quick Add</Button>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest font-display">{product.category}</p>
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-brand-blue fill-brand-blue" />
                    <span className="text-[10px] font-display">4.9</span>
                  </div>
                </div>
                <h3 className="font-display text-sm font-bold group-hover:text-brand-purple transition-colors">{product.name}</h3>
                <p className="text-brand-blue font-display font-black">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button variant="outline" size="lg">View All Products</Button>
        </div>
      </Section>

      {/* Trust Banner */}
      <Section className="bg-brand-gray/30 border-y border-white/5">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {[
            { title: 'Global Shipping', desc: 'We ship to over 50 countries worldwide.' },
            { title: 'Secure Checkout', desc: 'Your data is protected with 256-bit encryption.' },
            { title: 'Premium Quality', desc: 'Every item is tested by our pro players.' },
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              <h4 className="font-display text-sm font-bold">{item.title}</h4>
              <p className="text-white/40 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};
