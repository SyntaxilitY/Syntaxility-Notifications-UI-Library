export interface Notification {
    id: string;
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    type?: 'info' | 'success' | 'warning' | 'error';
    url?: string;
}

export interface NotificationsConfig {
    fetchNotifications?: (page: number, limit: number) => Promise<{
        data: Notification[];
        total: number;
        totalPages: number;
    }>;
    unreadCount?: number;
    maxPreviewItems?: number;
    onReadAll?: () => void;
    onNotificationClick?: (notification: Notification) => void;
}

export interface NotificationBellProps {
    unreadCount?: number;
    onClick?: () => void;
    className?: string;
}

export interface NotificationsModalProps {
    isOpen: boolean;
    onClose: () => void;
    notifications: Notification[];
    unreadCount: number;
    onReadAll: () => void;
    onViewAll: () => void;
    onNotificationClick?: (notification: Notification) => void;
}
