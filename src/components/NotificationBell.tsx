'use client';

import { useState, forwardRef } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { NotificationBellProps } from '../types';

export const NotificationBell = forwardRef<HTMLDivElement, NotificationBellProps>(
    ({ unreadCount = 0, onClick, className = '' }, ref) => {
        const [isHovered, setIsHovered] = useState(false);

        return (
            <div ref={ref} className={`relative ${className}`}>
                <motion.button
                    onClick={onClick}
                    onHoverStart={() => setIsHovered(true)}
                    onHoverEnd={() => setIsHovered(false)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative cursor-pointer p-3 text-gray-600 dark:text-gray-300 dark:hover:text-gray-200 hover:text-gray-900 focus:outline-none rounded-full bg-slate-100 hover:bg-slate-100/80 dark:bg-[#373737] dark:hover:bg-[#484848] transition-all duration-300"
                    aria-label={`${unreadCount} unread notifications`}
                >
                    <BellIcon className="h-6 w-6" />
                    <AnimatePresence>
                        {unreadCount > 0 && (
                            <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{ type: 'spring', bounce: 0.4 }}
                                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-[#282828]"
                            >
                                {unreadCount > 99 ? '99+' : unreadCount}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        );
    }
);

NotificationBell.displayName = 'NotificationBell';
