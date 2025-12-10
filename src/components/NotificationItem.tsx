import { motion } from 'framer-motion';
import { Notification } from '../types';
import { ClockIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

interface NotificationItemProps {
    notification: Notification;
    onClick?: (notification: Notification) => void;
    className?: string;
}

const typeStyles = {
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-500 dark:text-blue-100',
    success: 'bg-green-100 text-green-800 dark:bg-green-500 dark:text-green-100',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500 dark:text-yellow-100',
    error: 'bg-red-100 text-red-800 dark:bg-red-500 dark:text-red-100',
} as const;

export function NotificationItem({
    notification,
    onClick,
    className = '',
}: NotificationItemProps) {
    const timeAgo = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        return `${Math.floor(hours / 24)}d ago`;
    };

    return (
        <motion.button
            onClick={() => onClick?.(notification)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`cursor-pointer w-full p-4 text-left border-b border-gray-100 dark:border-[#484848] hover:bg-gray-50 dark:hover:bg-[#292929] focus:outline-none focus:bg-gray-50 dark:focus:bg-[#484848] transition-all duration-300 ${className}`}
            role="button"
            tabIndex={0}
            aria-label={`Notification: ${notification.title}`}
        >
            <div className="flex items-start space-x-3">
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium dark:text-gray-100 ${typeStyles[notification.type || 'info']}`}
                >
                    {notification.type || 'Info'}
                </span>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {notification.title}
                    </p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2 dark:text-gray-400">
                        {notification.message}
                    </p>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-400 flex-shrink-0">
                    <ClockIcon className="h-4 w-4" />
                    <span>{timeAgo(notification.timestamp)}</span>
                    {notification.url && <ArrowRightIcon className="h-4 w-4" />}
                </div>
            </div>
        </motion.button>
    );
}
