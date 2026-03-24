import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { Mail, MessageSquare, MapPin, Phone, Send, Globe, Twitter, Youtube, Twitch } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32">
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <Badge className="text-brand-purple">Get In Touch</Badge>
              <h1 className="text-5xl md:text-8xl font-black leading-none">CONTACT</h1>
              <p className="text-white/50 text-lg max-w-xl">
                Have a business inquiry? Want to partner with the next generation of esports? Drop us a message and let's build the future together.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail className="text-brand-purple" />, title: 'Email Us', value: 'hello@reverseesports.com', desc: 'General & Business Inquiries' },
                { icon: <MessageSquare className="text-brand-blue" />, title: 'Sponsorships', value: 'partners@reverseesports.com', desc: 'Brand & Partner Opportunities' },
                { icon: <MapPin className="text-brand-red" />, title: 'Headquarters', value: 'Los Angeles, CA', desc: 'The Reverse Training Facility' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold">{item.title}</h3>
                    <p className="text-white text-lg font-medium">{item.value}</p>
                    <p className="text-white/40 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <h4 className="font-display text-xs uppercase tracking-widest text-white/30 mb-6">Follow Our Journey</h4>
              <div className="flex gap-4">
                {[
                  { icon: <Twitter size={20} />, label: 'Twitter' },
                  { icon: <Youtube size={20} />, label: 'YouTube' },
                  { icon: <Twitch size={20} />, label: 'Twitch' },
                  { icon: <Globe size={20} />, label: 'Website' },
                ].map((social, i) => (
                  <button key={i} className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-8 md:p-12 rounded-[32px] border-white/10"
          >
            <h2 className="text-3xl font-black mb-8">SEND A MESSAGE</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors" placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors appearance-none text-white/60">
                  <option>General Inquiry</option>
                  <option>Sponsorship Opportunity</option>
                  <option>Media/Press</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-display text-white/50">Your Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-brand-purple transition-colors h-40" placeholder="How can we help you?" />
              </div>

              <Button type="submit" size="lg" className="w-full group">
                Send Message <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </Section>

      {/* Map Placeholder */}
      <Section className="pb-40">
        <div className="h-[400px] rounded-[40px] overflow-hidden border border-white/10 relative group">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" 
            alt="Map" 
            className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-opacity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass p-6 rounded-2xl border-brand-purple/40 text-center">
              <MapPin className="text-brand-purple mx-auto mb-2" size={32} />
              <h4 className="font-display text-sm font-bold">REVERSE HQ</h4>
              <p className="text-white/40 text-[10px] uppercase tracking-widest">Los Angeles, California</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
