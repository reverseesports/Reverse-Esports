import { useState } from 'react';
import { Section, Button, Badge } from '../components/UI';
import { motion } from 'motion/react';
import { Trophy, Shield, Zap, Target, Star, Filter } from 'lucide-react';

const teamsData = [
  {
    game: 'Valorant',
    players: [
      { tag: 'SHADOW', role: 'Duelist', stats: '1.45 KD', image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=400' },
      { tag: 'VORTEX', role: 'Initiator', stats: '85% Win Rate', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
      { tag: 'LUNA', role: 'Sentinel', stats: '250 ADR', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
      { tag: 'CYPHER', role: 'Controller', stats: 'Top 10 Radiant', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
      { tag: 'GHOST', role: 'Duelist', stats: 'MVP 2024', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400' },
    ]
  },
  {
    game: 'Fortnite',
    players: [
      { tag: 'BUILDS', role: 'IGL', stats: 'FNCS Finalist', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400' },
      { tag: 'CRANK', role: 'Fragger', stats: '15.2 Kills/Match', image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=400' },
      { tag: 'STORM', role: 'Support', stats: '5x Cash Cup Winner', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' },
    ]
  },
  {
    game: 'Call of Duty',
    players: [
      { tag: 'REAPER', role: 'SMG Slayer', stats: 'CDL Pro', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400' },
      { tag: 'SCOPE', role: 'Main AR', stats: '1.8 KD', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
    ]
  }
];

export const Teams = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const games = ['All', ...teamsData.map(t => t.game)];

  const filteredTeams = activeFilter === 'All' 
    ? teamsData 
    : teamsData.filter(t => t.game === activeFilter);

  return (
    <div className="pt-32">
      <Section className="text-center">
        <Badge className="mb-4 text-brand-blue">Elite Rosters</Badge>
        <h1 className="text-5xl md:text-8xl font-black mb-8">THE WARRIORS</h1>
        <p className="text-white/50 max-w-2xl mx-auto text-lg mb-12">
          Meet the elite athletes representing Reverse Esports across the world's most competitive titles.
        </p>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {games.map((game) => (
            <button
              key={game}
              onClick={() => setActiveFilter(game)}
              className={`px-6 py-2 font-display text-xs uppercase tracking-widest border transition-all duration-300 ${
                activeFilter === game 
                  ? 'bg-brand-purple border-brand-purple text-white neon-glow-purple' 
                  : 'bg-white/5 border-white/10 text-white/50 hover:border-white/30'
              }`}
            >
              {game}
            </button>
          ))}
        </div>

        {/* Teams Display */}
        <div className="space-y-32">
          {filteredTeams.map((team, teamIdx) => (
            <div key={teamIdx} className="space-y-12">
              <div className="flex items-center gap-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <h2 className="text-3xl md:text-5xl font-black italic">{team.game}</h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {team.players.map((player, playerIdx) => (
                  <motion.div
                    key={playerIdx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: playerIdx * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-brand-gray"
                  >
                    <img 
                      src={player.image} 
                      alt={player.tag} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-90" />
                    
                    {/* Player Info Overlay */}
                    <div className="absolute bottom-0 left-0 p-6 w-full text-left">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-brand-purple/20 text-brand-purple border-brand-purple/30">{player.role}</Badge>
                      </div>
                      <h3 className="text-2xl font-black group-hover:text-brand-purple transition-colors">{player.tag}</h3>
                      <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-widest mt-2">
                        <Star size={10} className="text-brand-blue" />
                        {player.stats}
                      </div>
                    </div>

                    {/* Hover Stats Detail */}
                    <div className="absolute inset-0 bg-brand-purple/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-center flex-col p-8 text-center justify-center">
                      <h4 className="font-display font-black text-xl mb-4">ACHIEVEMENTS</h4>
                      <div className="space-y-2 text-xs font-display uppercase tracking-widest">
                        <p>MVP 2024</p>
                        <p>12x Tournament Winner</p>
                        <p>Global Elite Rank</p>
                      </div>
                      <Button variant="primary" size="sm" className="mt-8 bg-brand-dark">View Profile</Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Recruitment CTA */}
      <Section className="bg-brand-gray/50 border-t border-white/5 mt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-black">THINK YOU HAVE WHAT IT TAKES?</h2>
          <p className="text-white/50 text-lg">
            We're always scouting for the next elite talent to join our ranks. If you dominate your game, we want to see it.
          </p>
          <Button size="lg" variant="primary">Apply for Recruitment</Button>
        </div>
      </Section>
    </div>
  );
};
