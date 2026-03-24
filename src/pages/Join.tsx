import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { CheckCircle2, Zap, Trophy, Users, Globe, Target } from 'lucide-react';

export const Join = () => {
  const benefits = [
    { title: 'Global Exposure', desc: 'Get featured in front of millions of fans across our social platforms.', icon: <Globe className="text-brand-blue" /> },
    { title: 'Pro Coaching', desc: 'Access to top-tier analysts and coaches to refine your gameplay.', icon: <Target className="text-brand-purple" /> },
    { title: 'Sponsorships', desc: 'Direct access to brand deals and exclusive partner equipment.', icon: <Zap className="text-brand-red" /> },
    { title: 'Tournament Access', desc: 'Entry into major leagues and invitationals under the Reverse banner.', icon: <Trophy className="text-brand-blue" /> },
  ];

  return (
    <div className="pt-32">
      <Section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-10">
            <div className="space-y-4">
              <Badge className="text-brand-purple">Recruitment Open</Badge>
              <h1 className="text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter">
                YOUR JOURNEY <br />
                <span className="text-gradient-purple">STARTS HERE.</span>
              </h1>
              <p className="text-white/50 text-lg md:text-xl leading-relaxed max-w-xl">
                Reverse Esports is looking for the elite. The grinders. The creators. The ones who refuse to lose. Are you ready to go pro?
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-3"
                >
                  <div className="w-10 h-10 glass flex items-center justify-center rounded-lg">
                    {benefit.icon}
                  </div>
                  <h3 className="font-display text-sm font-bold">{benefit.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="glass p-8 rounded-2xl border-brand-purple/20">
              <h4 className="font-display text-sm mb-4 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-purple" />
                MINIMUM REQUIREMENTS
              </h4>
              <ul className="space-y-3 text-xs text-white/60 font-medium">
                <li>• Top 1% Rank in your primary game</li>
                <li>• Consistent schedule (20+ hours/week)</li>
                <li>• Positive community presence</li>
                <li>• High-quality recording/streaming setup</li>
              </ul>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 md:p-12 rounded-[32px] border-white/10 relative z-10"
          >
            <h2 className="text-3xl font-black mb-8">APPLICATION FORM</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Gamer Tag</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors" placeholder="EliteGamer" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Primary Game</label>
                  <select className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors appearance-none text-white/60">
                    <option>Valorant</option>
                    <option>Fortnite</option>
                    <option>Call of Duty</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Current Rank</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors" placeholder="Radiant / Unreal" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Social / Portfolio Links</label>
                <textarea className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors h-24" placeholder="Twitch, YouTube, Tracker.gg links..." />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Why Reverse Esports?</label>
                <textarea className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors h-32" placeholder="Tell us what makes you different..." />
              </div>

              <Button type="submit" size="lg" className="w-full">Submit Application</Button>
              <p className="text-[10px] text-center text-white/30 uppercase tracking-widest">
                By submitting, you agree to our recruitment terms and conditions.
              </p>
            </form>
          </motion.div>
        </div>
      </Section>
    </div>
  );
};
