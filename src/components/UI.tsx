import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export const Section = ({ children, className = "", id, delay = 0 }: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}
    >
      {children}
    </motion.section>
  );
};

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = "", 
  onClick,
  type = 'button'
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-display uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  const variants = {
    primary: "bg-brand-purple text-white hover:bg-brand-purple/80 neon-glow-purple",
    secondary: "bg-brand-blue text-brand-dark hover:bg-brand-blue/80 neon-glow-blue font-bold",
    outline: "border-2 border-white/20 text-white hover:border-brand-purple hover:text-brand-purple",
    ghost: "text-white/60 hover:text-white hover:bg-white/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-8 py-3 text-sm",
    lg: "px-10 py-4 text-base md:text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const Badge = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <span className={`px-3 py-1 text-[10px] font-display uppercase tracking-widest bg-white/10 border border-white/10 rounded-full ${className}`}>
    {children}
  </span>
);
