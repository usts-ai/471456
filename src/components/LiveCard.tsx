import React from 'react';
import { motion } from 'framer-motion';

interface Content {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  price: number;
  isLive?: boolean;
  viewers?: number;
}

interface LiveCardProps {
  content: Content;
}

const LiveCard: React.FC<LiveCardProps> = ({ content }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-900 aspect-video">
        <img
          src={content.thumbnail}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        {content.isLive && (
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white text-xs font-bold">EN DIRECT</span>
          </motion.div>
        )}

        {content.viewers && (
          <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full flex items-center gap-2">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            <span className="text-white text-xs font-semibold">
              {content.viewers.toLocaleString()}
            </span>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 p-6"
        >
          <h3 className="text-white font-bold text-lg mb-2">
            {content.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300 bg-gray-800/50 px-3 py-1 rounded-full">
              {content.category}
            </span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-[#40E0D0] to-[#00C9FF] rounded-full text-white font-semibold text-sm hover:shadow-lg hover:shadow-[#40E0D0]/50 transition-all"
            >
              Regarder
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/30">
            <svg
              className="w-10 h-10 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LiveCard;
