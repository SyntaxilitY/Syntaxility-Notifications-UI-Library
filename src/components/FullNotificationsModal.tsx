'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, BellIcon } from '@heroicons/react/24/outline';
import { NotificationItem } from './NotificationItem';
import { Notification } from '../types';

interface FullNotificationsModalProps {
    isOpen: boolean;
    onClose: () => void;
    notifications: Notification[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
    isLoading: boolean;
    onNotificationClick?: (notification: Notification) => void;
    onLoadNextPage: () => void;
    onPreviousPage: () => void;
}

export function FullNotificationsModal({
    isOpen,
    onClose,
    notifications,
    currentPage,
    totalPages,
    totalCount,
    isLoading,
    onNotificationClick,
    onLoadNextPage,
    onPreviousPage,
}: FullNotificationsModalProps) {
    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.85 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.85 },
    };

    // Generate unique composite key for safety
    const getUniqueKey = (notification: Notification, index: number) =>
        `${notification.id}-${index}-${currentPage}`;

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <>
                    <motion.div
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 bg-black/30 dark:bg-[#373737]/5 backdrop-blur-sm z-50"
                        aria-hidden
                        onClick={onClose}
                    />
                    <motion.div
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 max-h-full"
                        role="dialog"
                        aria-modal="true"
                        aria-label="All notifications"
                    >
                        <div className="w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#373737] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                            {/* Header */}
                            <div className="p-6 border-b border-gray-100 dark:border-[#484848] sticky top-0 bg-white dark:bg-[#373737] z-10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            Notifications
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1 dark:text-white">
                                            {totalCount} total notifications
                                        </p>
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

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto custom-scrollbar">
                                {notifications.map((notification, index) => (
                                    <NotificationItem
                                        key={getUniqueKey(notification, index)}
                                        notification={notification}
                                        onClick={onNotificationClick}
                                    />
                                ))}

                                {isLoading && (
                                    <div className="p-8 text-center">
                                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
                                    </div>
                                )}

                                {notifications.length === 0 && !isLoading && (
                                    <div className="p-12 text-center">
                                        <BellIcon className="h-16 w-16 text-gray-300 dark:text-white mx-auto mb-4" />
                                        <h4 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
                                            No notifications yet
                                        </h4>
                                        <p className="text-gray-500 max-w-sm mx-auto">
                                            Stay tuned! We'll notify you when something interesting happens.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Pagination Footer */}
                            {totalPages > 0 && (
                                <div className="p-6 border-t border-gray-100 dark:border-[#484848] bg-gray-50 dark:bg-[#373737] sticky bottom-0">
                                    <div className="flex items-center justify-between">
                                        <button
                                            onClick={onPreviousPage}
                                            disabled={currentPage === 1}
                                            className={`
                                                flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-white bg-white dark:bg-[#373737] border border-gray-300 dark:border-[#484848] rounded-xl hover:bg-gray-50 dark:hover:bg-[#373737] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 flex-shrink-0
                                                ${currentPage === 0 ? 'opacity-50 pointer-events-none' : 'opacity-100 cursor-pointer'}
                                            `}
                                        >
                                            <ChevronLeftIcon className="h-4 w-4" />
                                            <span>Previous</span>
                                        </button>

                                        <div className="flex items-center space-x-2 text-sm text-gray-700 dark:text-white">
                                            <span>
                                                Page {currentPage} of {totalPages}
                                            </span>
                                            <span className="text-gray-500 dark:text-white">({totalCount} total)</span>
                                        </div>

                                        <button
                                            onClick={onLoadNextPage}
                                            disabled={currentPage >= totalPages || isLoading}
                                            className={`
                                                flex items-center space-x-2 px-4 py-2 text-sm font-medium text-blue-600 dark:text-white bg-blue-50 dark:bg-[#484848] border border-blue-200 dark:border-[#484848] rounded-xl hover:bg-blue-100 dark:hover:bg-[#373737] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 flex-shrink-0
                                                ${currentPage >= totalPages || isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100 cursor-pointer'}
                                            `}
                                        >
                                            <span>Next</span>
                                            <ChevronRightIcon className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
