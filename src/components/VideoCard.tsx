import React from 'react';
import { motion } from 'framer-motion';

interface Content {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  price: number;
  duration?: string;
}

interface VideoCardProps {
  content: Content;
}

const VideoCard: React.FC<VideoCardProps> = ({ content }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-lg bg-gray-900 aspect-[2/3]">
        <img
          src={content.thumbnail}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {content.duration && (
          <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs font-semibold">
            {content.duration}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 p-4"
        >
          <h3 className="text-white font-bold text-sm mb-1 line-clamp-2">
            {content.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-300">{content.category}</span>
            <span className="text-sm font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              {content.price}€
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/30">
            <svg
              className="w-8 h-8 text-white ml-1"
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

export default VideoCard;
