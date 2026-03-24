import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Trophy, ShoppingBag, Users, Info, MessageSquare, Play } from 'lucide-react';
import { Button } from './UI';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Play size={18} /> },
    { name: 'Teams', path: '/teams', icon: <Trophy size={18} /> },
    { name: 'About', path: '/about', icon: <Info size={18} /> },
    { name: 'Content', path: '/content', icon: <Play size={18} /> },
    { name: 'Join', path: '/join', icon: <Users size={18} /> },
    { name: 'Shop', path: '/shop', icon: <ShoppingBag size={18} /> },
    { name: 'Contact', path: '/contact', icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-purple flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-500">
            <span className="font-display font-black text-2xl -rotate-45 group-hover:-rotate-90 transition-transform duration-500">R</span>
          </div>
          <span className="font-display text-xl font-black tracking-tighter hidden sm:block">
            REVERSE<span className="text-brand-purple">ESPORTS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-display text-xs uppercase tracking-widest hover:text-brand-purple transition-colors ${location.pathname === link.path ? 'text-brand-purple' : 'text-white/70'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/join">
            <Button size="sm" variant="primary">Apply Now</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 font-display text-sm uppercase tracking-widest py-2"
                >
                  <span className="text-brand-purple">{link.icon}</span>
                  {link.name}
                </Link>
              ))}
              <Link to="/join" onClick={() => setIsOpen(false)}>
                <Button className="w-full" variant="primary">Apply Now</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-brand-dark border-t border-white/5 pt-20 pb-10 px-6 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
      <div className="space-y-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-purple flex items-center justify-center rotate-45">
            <span className="font-display font-black text-lg -rotate-45">R</span>
          </div>
          <span className="font-display text-lg font-black tracking-tighter">REVERSE</span>
        </Link>
        <p className="text-white/50 text-sm leading-relaxed">
          The next generation of competitive excellence. We don't just play the game. We reverse the odds.
        </p>
        <div className="flex gap-4">
          {['Twitch', 'YouTube', 'Twitter', 'Discord'].map((social) => (
            <a key={social} href="#" className="w-10 h-10 glass flex items-center justify-center rounded-full hover:bg-brand-purple transition-colors">
              <span className="sr-only">{social}</span>
              <div className="w-4 h-4 bg-white/20 rounded-sm" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-display text-sm mb-6">Quick Links</h4>
        <ul className="space-y-4 text-sm text-white/50">
          <li><Link to="/teams" className="hover:text-brand-purple transition-colors">Our Teams</Link></li>
          <li><Link to="/join" className="hover:text-brand-purple transition-colors">Recruitment</Link></li>
          <li><Link to="/shop" className="hover:text-brand-purple transition-colors">Official Merch</Link></li>
          <li><Link to="/content" className="hover:text-brand-purple transition-colors">Media Hub</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display text-sm mb-6">Support</h4>
        <ul className="space-y-4 text-sm text-white/50">
          <li><Link to="/contact" className="hover:text-brand-purple transition-colors">Business Inquiries</Link></li>
          <li><Link to="/contact" className="hover:text-brand-purple transition-colors">Sponsorships</Link></li>
          <li><a href="#" className="hover:text-brand-purple transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-brand-purple transition-colors">Terms of Service</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display text-sm mb-6">Newsletter</h4>
        <p className="text-white/50 text-sm mb-4">Get the latest hype delivered to your inbox.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="bg-white/5 border border-white/10 px-4 py-2 text-sm focus:outline-none focus:border-brand-purple w-full"
          />
          <Button size="sm">Join</Button>
        </div>
      </div>
    </div>
    <div className="text-center text-white/20 text-[10px] uppercase tracking-[0.2em] font-display">
      © 2026 REVERSE ESPORTS. ALL RIGHTS RESERVED. DESIGNED FOR THE ELITE.
    </div>
  </footer>
);
