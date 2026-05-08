'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModuleProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function DetailModule({ isOpen, onClose, title, children }: ModuleProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            zIndex: 1000,
            background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="glass"
            style={{ 
              width: '90%', 
              maxWidth: '1000px', 
              maxHeight: '80vh', 
              padding: '4rem', 
              position: 'relative',
              overflowY: 'auto'
            }}
          >
            <button 
              onClick={onClose}
              style={{ 
                position: 'absolute', 
                top: '2rem', 
                right: '2rem', 
                background: 'none', 
                border: 'none', 
                color: 'white', 
                cursor: 'pointer' 
              }}
            >
              <X size={32} />
            </button>

            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{title}</h2>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
