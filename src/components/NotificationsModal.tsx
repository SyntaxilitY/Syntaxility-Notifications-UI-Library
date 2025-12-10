'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, ChevronRightIcon, BellIcon } from '@heroicons/react/24/outline';
import { NotificationItem } from './NotificationItem';
import { NotificationsModalProps, Notification } from '../types';

const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
} as const;

interface Position {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
    width: string;
}

export function NotificationsModal({
    isOpen,
    onClose,
    notifications,
    unreadCount,
    onReadAll,
    onViewAll,
    onNotificationClick,
}: NotificationsModalProps) {
    const [position, setPosition] = useState<Position>({ top: '4rem', right: '1rem', width: '28rem' });
    const bellRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    // Smart positioning based on bell location and screen size
    const calculatePosition = useCallback(() => {
        if (!isOpen || !bellRef.current) return;

        const bellRect = bellRef.current.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        let newPosition: Position = {
            top: `${bellRect.bottom + 8}px`,
            right: `${viewportWidth - bellRect.right}px`,
            width: '28rem',
        };

        // Calculate available space
        const spaceRight = viewportWidth - bellRect.right;
        const spaceLeft = bellRect.left;
        const spaceBelow = viewportHeight - bellRect.bottom;

        // Prefer right side (default dropdown behavior)
        if (spaceRight < 300) {
            // Try left side
            newPosition = {
                top: `${bellRect.bottom + 8}px`,
                left: `${bellRect.left - 300}px`,
                width: '28rem',
            };
        }

        // Bottom center if no vertical space
        if (spaceBelow < 450) {
            newPosition = {
                bottom: '1rem',
                left: '50%',
                width: '28rem',
            };
        }

        // Ensure modal doesn't exceed viewport bounds
        if (newPosition.left && parseFloat(newPosition.left) < 16) {
            newPosition = { top: newPosition.top || '4rem', right: '1rem', width: '28rem' };
        }

        setPosition(newPosition);
    }, [isOpen]);

    useEffect(() => {
        calculatePosition();
    }, [calculatePosition]);

    // Keyboard and resize handlers
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        const handleResize = () => {
            calculatePosition();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscape);
            window.addEventListener('resize', handleResize);
        }

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
            window.removeEventListener('resize', handleResize);
        };
    }, [isOpen, onClose, calculatePosition]);

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 10 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { type: 'spring', bounce: 0.25, duration: 0.3 },
        },
        exit: { opacity: 0, scale: 0.95, y: 10 },
    } as const;

    const handleNotificationClick = (notification: Notification) => {
        onNotificationClick?.(notification);
    };

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <>
                    <motion.div
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 bg-black/10 dark:bg-[#373737]/10 backdrop-blur-sm z-40"
                        aria-hidden="true"
                        onClick={onClose}
                    />
                    <motion.div
                        ref={modalRef}
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed bg-white dark:bg-[#373737] rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[90vh]"
                        style={{
                            top: position.top,
                            right: position.right,
                            bottom: position.bottom,
                            left: position.left,
                            width: position.width,
                            transform: position.bottom ? 'translateX(-50%)' : undefined,
                        }}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Notifications"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 dark:border-none sticky top-0 bg-slate-100 dark:bg-[#484848] backdrop-blur-sm z-10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 rounded-xl">
                                        <BellIcon className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{unreadCount} unread</p>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-1.5 cursor-pointer text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#484848] rounded-full transition-all group"
                                    aria-label="Close notifications"
                                >
                                    <XMarkIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                </button>
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-96 overflow-y-auto custom-scrollbar">
                            {notifications.slice(0, 5).map((notification, index) => (
                                <NotificationItem
                                    key={notification.id}
                                    notification={notification}
                                    onClick={handleNotificationClick}
                                    className={index === 0 ? 'border-t border-gray-100 dark:border-[#484848]' : ''}
                                />
                            ))}
                            {notifications.length === 0 && (
                                <div className="p-12 text-center">
                                    <div className="w-16 h-16 bg-gray-100 dark:bg-[#484848] rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <BellIcon className="h-8 w-8 text-gray-400 dark:text-gray-200" />
                                    </div>
                                    <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications</h4>
                                    <p className="text-gray-500 text-sm dark:text-gray-400">You'll see updates here.</p>
                                </div>
                            )}
                        </div>

                        {/* Footer Actions */}
                        <div className="p-5 border-t border-gray-100 dark:border-[#484848] bg-slate-100 dark:bg-[#484848]">
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500 dark:text-slate-100">
                                    Showing {Math.min(5, notifications.length)} of {notifications.length}
                                </span>
                                <div className="flex space-x-2">
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={onReadAll}
                                            className="cursor-pointer px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 hover:bg-blue-100 dark:bg-[#373737] dark:hover:bg-[#585858] rounded-full transition-all duration-300"
                                        >
                                            Read all
                                        </button>
                                    )}
                                    <button
                                        onClick={onViewAll}
                                        className="cursor-pointer flex items-center space-x-1.5 px-3 py-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 hover:bg-blue-100 dark:bg-[#373737] dark:hover:bg-[#585858] rounded-full transition-all duration-300"
                                    >
                                        <span>View all</span>
                                        <ChevronRightIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
