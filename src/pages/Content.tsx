import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { Play, Youtube, Twitch, Filter, Search, Share2, Heart } from 'lucide-react';

const mediaItems = [
  { id: 1, title: 'THE COMEBACK: GRAND FINALS', category: 'Tournament', views: '1.2M', duration: '15:24', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'SHADOW 1V5 ACE CLUTCH', category: 'Highlights', views: '850K', duration: '2:10', image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'PRO TIPS: VALORANT AIM', category: 'Tutorial', views: '420K', duration: '10:05', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'REVERSE HOUSE TOUR', category: 'Vlog', views: '2.1M', duration: '22:15', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'FUNNY MOMENTS #42', category: 'Funny', views: '600K', duration: '8:30', image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'FORTNITE FNCS HIGHLIGHTS', category: 'Tournament', views: '900K', duration: '12:45', image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&q=80&w=800' },
];

export const Content = () => {
  return (
    <div className="pt-32">
      <Section>
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
            <Badge className="text-brand-red">Media Hub</Badge>
            <h1 className="text-5xl md:text-8xl font-black">CONTENT</h1>
            <p className="text-white/50 max-w-xl text-lg">
              The home of hype. Watch our latest tournament runs, player highlights, and exclusive behind-the-scenes content.
            </p>
          </div>
          <div className="flex gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                type="text" 
                placeholder="Search videos..." 
                className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple"
              />
            </div>
            <Button variant="outline" size="md">
              <Filter size={18} className="mr-2" /> Filter
            </Button>
          </div>
        </div>

        {/* Featured Video */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 mb-20 group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2000" 
            alt="Featured" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-brand-purple rounded-full flex items-center justify-center neon-glow-purple group-hover:scale-110 transition-transform">
              <Play fill="white" size={40} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <Badge className="mb-4 bg-brand-red border-brand-red/30">Live Now</Badge>
            <h2 className="text-3xl md:text-6xl font-black mb-4">REVERSE VS. GALAXY: THE REMATCH</h2>
            <div className="flex items-center gap-6 text-white/60 font-display text-xs tracking-widest">
              <span className="flex items-center gap-2"><Twitch size={14} className="text-brand-purple" /> 45.2K WATCHING</span>
              <span className="flex items-center gap-2"><Youtube size={14} className="text-brand-red" /> 120K VIEWS</span>
            </div>
          </div>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaItems.map((video, i) => (
            <motion.div 
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-4">
                <img 
                  src={video.image} 
                  alt={video.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/0 transition-colors" />
                <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded text-[10px] font-display">
                  {video.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-brand-purple rounded-full flex items-center justify-center">
                    <Play fill="white" size={20} />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <Badge className="text-[8px] py-0.5">{video.category}</Badge>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart size={14} className="hover:text-brand-red" />
                    <Share2 size={14} className="hover:text-brand-blue" />
                  </div>
                </div>
                <h3 className="font-display text-sm font-bold group-hover:text-brand-purple transition-colors line-clamp-1">
                  {video.title}
                </h3>
                <p className="text-white/40 text-[10px] uppercase tracking-widest">
                  {video.views} VIEWS • 2 DAYS AGO
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button variant="outline" size="lg">Load More Content</Button>
        </div>
      </Section>
    </div>
  );
};
