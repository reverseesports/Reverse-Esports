import { motion } from 'motion/react';
import { Section, Button, Badge } from '../components/UI';
import { Trophy, Users, Youtube, Twitch, ArrowRight, Play, Zap, Shield, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Visual Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/80 to-brand-dark z-10" />
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2070" 
            alt="Esports Arena" 
            className="w-full h-full object-cover opacity-40 scale-110 animate-pulse"
            referrerPolicy="no-referrer"
          />
          {/* Animated Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/20 blur-[120px] rounded-full animate-pulse delay-700" />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 text-brand-blue border-brand-blue/30">Next-Gen Excellence</Badge>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-[0.9] tracking-tighter">
              DOMINATE <br />
              <span className="text-gradient-purple">THE FUTURE</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Reverse Esports is more than a team. We are a movement of competitive excellence, content creation, and community power.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/join">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">Join the Team</Button>
              </Link>
              <Link to="/content">
                <Button size="lg" variant="outline" className="w-full sm:w-auto group">
                  Watch Highlights <Play size={18} className="ml-2 group-hover:text-brand-purple transition-colors" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-brand-purple rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Social Proof / Stats */}
      <Section className="bg-brand-gray/50 border-y border-white/5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Active Players', value: '50+', icon: <Users className="text-brand-purple" /> },
            { label: 'Tournament Wins', value: '12', icon: <Trophy className="text-brand-blue" /> },
            { label: 'Total Followers', value: '1.2M', icon: <Youtube className="text-brand-red" /> },
            { label: 'Global Rank', value: '#1', icon: <Target className="text-brand-purple" /> },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-2"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-display font-black">{stat.value}</div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest font-display">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          <Twitch size={40} />
          <Youtube size={40} />
          <div className="font-display font-black text-2xl">DISCORD</div>
          <div className="font-display font-black text-2xl">TIKTOK</div>
          <div className="font-display font-black text-2xl">X</div>
        </div>
      </Section>

      {/* About Snapshot */}
      <Section className="relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-purple/20 blur-3xl rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=2071" 
              alt="Gaming Setup" 
              className="rounded-2xl border border-white/10 relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-purple rounded-full flex items-center justify-center">
                  <Zap className="text-white" />
                </div>
                <div>
                  <div className="font-display text-sm">ESTABLISHED</div>
                  <div className="text-white/50 text-xs">2024 • LOS ANGELES</div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <Badge className="text-brand-purple">Our Mission</Badge>
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              WE DON'T JUST PLAY. <br />
              <span className="text-white/40 text-3xl md:text-5xl">WE REVERSE THE ODDS.</span>
            </h2>
            <p className="text-white/60 leading-relaxed text-lg">
              Reverse Esports was born from a simple idea: that competitive gaming should be about more than just winning. It's about the grind, the community, and the stories we tell along the way. We provide our players with the ultimate platform to rise, compete, and dominate.
            </p>
            <Link to="/about">
              <Button variant="outline" className="group">
                Full Brand Story <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Teams / Games Section */}
      <Section className="bg-brand-gray/30">
        <div className="text-center mb-20">
          <Badge className="mb-4">Elite Rosters</Badge>
          <h2 className="text-4xl md:text-6xl font-black">OUR DIVISIONS</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Valorant', image: 'https://images.unsplash.com/photo-1614027126733-75778cca0a76?auto=format&fit=crop&q=80&w=1000', players: 5, color: 'brand-red' },
            { name: 'Fortnite', image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&q=80&w=1000', players: 4, color: 'brand-blue' },
            { name: 'Call of Duty', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=1000', players: 4, color: 'brand-purple' },
          ].map((game, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group relative h-[500px] overflow-hidden rounded-2xl border border-white/10"
            >
              <img 
                src={game.image} 
                alt={game.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className={`w-12 h-1 bg-${game.color} mb-4`} />
                <h3 className="text-3xl font-black mb-2">{game.name}</h3>
                <p className="text-white/50 text-sm mb-6 uppercase tracking-widest">{game.players} ACTIVE PROS</p>
                <Link to="/teams">
                  <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent hover:text-white">
                    View Roster <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Content / Highlights */}
      <Section>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4">
            <Badge className="text-brand-red">Latest Hype</Badge>
            <h2 className="text-4xl md:text-6xl font-black">CONTENT HUB</h2>
          </div>
          <Link to="/content">
            <Button variant="outline">Browse All Media</Button>
          </Link>
        </div>
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 relative group cursor-pointer overflow-hidden rounded-2xl border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=2070" 
              alt="Highlight" 
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 bg-brand-purple rounded-full flex items-center justify-center neon-glow-purple">
                <Play fill="white" size={32} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-brand-dark to-transparent">
              <h3 className="text-2xl font-black mb-2">REVERSE VALORANT: THE COMEBACK</h3>
              <p className="text-white/60 text-sm">Watch our pro team reverse a 3-12 deficit in the Grand Finals.</p>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            {[1, 2].map((item) => (
              <div key={item} className="group cursor-pointer space-y-4">
                <div className="aspect-video overflow-hidden rounded-xl border border-white/10 relative">
                  <img 
                    src={`https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=1000&sig=${item}`} 
                    alt="Clip" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 glass px-2 py-1 rounded text-[10px] font-display">0:45</div>
                </div>
                <h4 className="font-display text-sm group-hover:text-brand-purple transition-colors">INSANE 1V4 CLUTCH BY @SHADOW</h4>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Join Reverse Section */}
      <Section className="bg-brand-purple relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-black text-brand-dark leading-none">
              READY TO <br />
              RISE UP?
            </h2>
            <p className="text-brand-dark/70 text-lg font-medium">
              We are always looking for the next generation of elite talent. Whether you're a pro player, a rising creator, or a community leader, Reverse has a place for you.
            </p>
            <div className="space-y-4">
              {[
                { title: 'Elite Exposure', desc: 'Get featured on our global channels.' },
                { title: 'Pro Coaching', desc: 'Learn from the best in the industry.' },
                { title: 'Brand Deals', desc: 'Access exclusive sponsor partnerships.' },
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-brand-dark rounded-full flex items-center justify-center mt-1">
                    <Zap size={12} className="text-brand-purple" />
                  </div>
                  <div>
                    <div className="font-display text-sm text-brand-dark font-bold">{benefit.title}</div>
                    <div className="text-brand-dark/60 text-xs">{benefit.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/join">
              <Button variant="primary" className="bg-brand-dark text-white hover:bg-brand-dark/90 neon-glow-purple">
                Apply to Join
              </Button>
            </Link>
          </div>
          <div className="hidden lg:block relative">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass p-4 rounded-2xl border-white/20"
            >
              <img 
                src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&q=80&w=1000" 
                alt="Player" 
                className="rounded-xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Sponsors */}
      <Section className="text-center">
        <p className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-display mb-12">POWERED BY THE BEST</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="font-display font-black text-3xl">RAZER</div>
          <div className="font-display font-black text-3xl">LOGITECH</div>
          <div className="font-display font-black text-3xl">RED BULL</div>
          <div className="font-display font-black text-3xl">INTEL</div>
          <div className="font-display font-black text-3xl">NVIDIA</div>
        </div>
      </Section>

      {/* Final CTA Banner */}
      <Section className="pb-40">
        <div className="glass p-12 md:p-24 rounded-[40px] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-red" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter">
              THE FUTURE IS <br />
              <span className="text-gradient-purple">IN YOUR HANDS.</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Don't wait for the opportunity. Create it. Join Reverse Esports today and start your journey to the top.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/join">
                <Button size="lg">Apply Now</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="ghost">Partner With Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
