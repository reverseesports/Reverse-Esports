import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { Shield, Zap, Target, Users, Trophy, Globe } from 'lucide-react';

export const About = () => {
  const milestones = [
    { year: '2024', title: 'The Genesis', desc: 'Reverse Esports was founded in Los Angeles with a single Valorant roster.' },
    { year: '2025', title: 'Global Expansion', desc: 'Expanded into Fortnite and CoD, securing our first major tournament win.' },
    { year: '2026', title: 'The Future', desc: 'Launching our state-of-the-art training facility and global talent scout program.' },
  ];

  return (
    <div className="pt-32">
      {/* Hero */}
      <Section className="text-center">
        <Badge className="mb-4 text-brand-purple">Our Story</Badge>
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-none">
          WE REVERSE <br />
          <span className="text-gradient-purple">THE ODDS.</span>
        </h1>
        <p className="text-white/50 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
          Reverse Esports is a premier global esports organization dedicated to competitive excellence, high-tier content, and building a community that lasts.
        </p>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-brand-gray/30">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="glass p-12 rounded-3xl border-brand-purple/20 space-y-6">
            <div className="w-12 h-12 bg-brand-purple rounded-xl flex items-center justify-center">
              <Target className="text-white" />
            </div>
            <h2 className="text-3xl font-black">OUR MISSION</h2>
            <p className="text-white/60 leading-relaxed">
              To empower the next generation of gamers by providing them with the resources, coaching, and platform they need to dominate the world stage. We believe in talent, but we bet on the grind.
            </p>
          </div>
          <div className="glass p-12 rounded-3xl border-brand-blue/20 space-y-6">
            <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center">
              <Zap className="text-white" />
            </div>
            <h2 className="text-3xl font-black">OUR VISION</h2>
            <p className="text-white/60 leading-relaxed">
              To become the most influential brand in the gaming space, bridging the gap between professional competition and mainstream entertainment through innovation and authenticity.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <div className="text-center mb-20">
          <Badge className="mb-4">Core Values</Badge>
          <h2 className="text-4xl md:text-6xl font-black">WHAT WE STAND FOR</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: 'Excellence', desc: 'We settle for nothing less than the top spot in everything we do.', icon: <Trophy className="text-brand-purple" /> },
            { title: 'Integrity', desc: 'We compete with honor and respect for the game and our opponents.', icon: <Shield className="text-brand-blue" /> },
            { title: 'Community', desc: 'Our fans are the heartbeat of Reverse. We grow together.', icon: <Users className="text-brand-red" /> },
          ].map((value, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 glass rounded-full flex items-center justify-center neon-glow-purple">
                  {value.icon}
                </div>
              </div>
              <h3 className="text-xl font-black">{value.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-brand-dark overflow-hidden">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
          
          <div className="space-y-24 relative z-10">
            {milestones.map((m, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 text-center md:text-right space-y-4">
                  <div className={`text-4xl font-black ${i % 2 !== 0 ? 'md:text-left' : ''}`}>{m.year}</div>
                  <h3 className={`text-2xl font-black text-brand-purple ${i % 2 !== 0 ? 'md:text-left' : ''}`}>{m.title}</h3>
                  <p className={`text-white/50 text-sm max-w-sm ml-auto ${i % 2 !== 0 ? 'md:ml-0 md:mr-auto md:text-left' : ''}`}>
                    {m.desc}
                  </p>
                </div>
                <div className="w-4 h-4 bg-brand-purple rounded-full neon-glow-purple relative z-20" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Culture Image */}
      <Section>
        <div className="relative h-[600px] rounded-[40px] overflow-hidden border border-white/10">
          <img 
            src="https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&q=80&w=2000" 
            alt="Team Culture" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12 right-12 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6">BUILT BY PLAYERS, FOR PLAYERS.</h2>
            <Button size="lg">Join the Movement</Button>
          </div>
        </div>
      </Section>
    </div>
  );
};
