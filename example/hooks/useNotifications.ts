// src/hooks/useNotifications.ts - NO DEMO DATA
import { useState, useCallback, useEffect } from 'react';
import { Notification, NotificationsConfig } from '../types';

export function useNotifications(config: NotificationsConfig = {}) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [fullNotifications, setFullNotifications] = useState<Notification[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isFullModalOpen, setIsFullModalOpen] = useState(false);

    const fetchNotifications = useCallback(async (
        page = 1,
        limit = 10,
        isPreview = false
    ) => {
        setIsLoading(true);
        try {
            const result = await config.fetchNotifications?.(page, limit);

            if (!result) {
                setNotifications([]);
                setFullNotifications([]);
                return;
            }

            if (isPreview) {
                setNotifications(result.data.slice(0, config.maxPreviewItems ?? 5));
                setUnreadCount(result.data.filter(n => !n.read).length);
            } else {
                setFullNotifications(prev => {
                    const newData = page === 1 ? result.data : [...prev, ...result.data];
                    return newData;
                });
            }

            setTotalPages(result.totalPages);
            setTotalCount(result.total);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setIsLoading(false);
        }
    }, [config]);

    const readAll = useCallback(async () => {
        config.onReadAll?.();
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        setUnreadCount(0);
    }, [config]);

    const loadNextPage = useCallback(() => {
        const nextPage = currentPage + 1;
        if (nextPage <= totalPages) {
            setCurrentPage(nextPage);
            fetchNotifications(nextPage, 10, false);
        }
    }, [currentPage, totalPages, fetchNotifications]);

    const loadPreviousPage = useCallback(() => {
        const prevPage = currentPage - 1;
        if (prevPage >= 1) {
            setCurrentPage(prevPage);
            fetchNotifications(prevPage, 10, false);
        }
    }, [currentPage, fetchNotifications]);

    // Initial preview load
    useEffect(() => {
        fetchNotifications(1, 5, true);
    }, []);

    return {
        notifications,
        fullNotifications,
        unreadCount,
        currentPage,
        totalPages,
        totalCount,
        isLoading,
        isPreviewOpen,
        isFullModalOpen,
        setIsPreviewOpen,
        setIsFullModalOpen,
        readAll,
        loadNextPage,
        loadPreviousPage,
    };
}
