import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VideoCard from '../components/VideoCard';
import LiveCard from '../components/LiveCard';

interface Content {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  price: number;
  duration?: string;
  isLive?: boolean;
  viewers?: number;
}

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vod' | 'live'>('vod');
  const [searchQuery, setSearchQuery] = useState('');

  const vodContent: Content[] = [
    {
      id: 1,
      title: 'Documentaire Nature',
      category: 'Documentaire',
      thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
      price: 4.99,
      duration: '1h 32min'
    },
    {
      id: 2,
      title: 'Action Épique',
      category: 'Action',
      thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
      price: 5.99,
      duration: '2h 15min'
    },
    {
      id: 3,
      title: 'Comédie Moderne',
      category: 'Comédie',
      thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80',
      price: 3.99,
      duration: '1h 45min'
    },
    {
      id: 4,
      title: 'Science-Fiction',
      category: 'Sci-Fi',
      thumbnail: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80',
      price: 6.99,
      duration: '2h 30min'
    },
    {
      id: 5,
      title: 'Drame Intense',
      category: 'Drame',
      thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
      price: 4.99,
      duration: '1h 55min'
    },
    {
      id: 6,
      title: 'Thriller Psychologique',
      category: 'Thriller',
      thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80',
      price: 5.99,
      duration: '2h 05min'
    }
  ];

  const liveContent: Content[] = [
    {
      id: 101,
      title: 'Concert Live',
      category: 'Musique',
      thumbnail: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
      price: 0,
      isLive: true,
      viewers: 1250
    },
    {
      id: 102,
      title: 'Match de Football',
      category: 'Sport',
      thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      price: 0,
      isLive: true,
      viewers: 3420
    },
    {
      id: 103,
      title: 'Conférence Tech',
      category: 'Éducation',
      thumbnail: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
      price: 0,
      isLive: true,
      viewers: 890
    },
    {
      id: 104,
      title: 'Cuisine en Direct',
      category: 'Lifestyle',
      thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
      price: 0,
      isLive: true,
      viewers: 567
    }
  ];

  const filteredVod = vodContent.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLive = liveContent.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] text-white">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <main className="pb-20">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative px-4 pt-24 pb-12 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] opacity-20 blur-3xl"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent"
            >
              Votre Univers de Streaming
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-300 mb-8"
            >
              Découvrez des milliers de contenus VOD et regardez vos émissions préférées en direct
            </motion.p>
          </div>
        </motion.section>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4 mb-8 px-4"
        >
          <button
            onClick={() => setActiveTab('vod')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'vod'
                ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white shadow-lg shadow-[#007BFF]/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            VOD
          </button>
          <button
            onClick={() => setActiveTab('live')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'live'
                ? 'bg-gradient-to-r from-[#40E0D0] to-[#00C9FF] text-white shadow-lg shadow-[#40E0D0]/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Live
          </button>
        </motion.div>

        {/* Content Grid */}
        <AnimatePresence mode="wait">
          {activeTab === 'vod' ? (
            <motion.div
              key="vod"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="px-4"
            >
              <h2 className="text-2xl font-bold mb-6 text-center">Catalogue VOD</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
                {filteredVod.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <VideoCard content={item} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="live"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="px-4"
            >
              <h2 className="text-2xl font-bold mb-6 text-center">Streams en Direct</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {filteredLive.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <LiveCard content={item} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
