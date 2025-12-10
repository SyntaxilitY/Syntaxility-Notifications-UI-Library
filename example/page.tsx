'use client';

import { useState, useRef } from 'react';
import { NotificationBell } from './components/NotificationBell';
import { NotificationsModal } from './components/NotificationsModal';
import { FullNotificationsModal } from './components/FullNotificationsModal';
import { useNotificationSystem } from './hooks/useNotificationSystem';
import { Notification } from './types';

export function NotificationsUI() {
  const {
    notifications,
    fullNotifications,
    unreadCount,
    isPreviewOpen,
    isFullModalOpen,
    setIsPreviewOpen,
    setIsFullModalOpen,
    readAll,
    currentPage,
    totalPages,
    totalCount,
    isLoading,
    loadPreviousPage,
    loadNextPage,
  } = useNotificationSystem();

  const bellRef = useRef<HTMLDivElement>(null);

  const handleNotificationClick = (notification: Notification) => {
    setIsPreviewOpen(false);
    // Mark as read, navigate, etc.
  };

  return (
    <section className="flex flex-col h-screen items-end p-8 bg-white dark:bg-[#282828]">
      {/* Demo Navbar Context */}
      <nav className="w-full rounded-3xl p-6 mb-8 flex items-center justify-between">
        <span></span>
        <NotificationBell
          ref={bellRef}
          unreadCount={unreadCount}
          onClick={() => setIsPreviewOpen(true)}
          className="flex-shrink-0"
        />
      </nav>

      <NotificationsModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        onReadAll={readAll}
        onViewAll={() => setIsFullModalOpen(true)}
        onNotificationClick={handleNotificationClick}
      />

      <FullNotificationsModal
        isOpen={isFullModalOpen}
        onClose={() => setIsFullModalOpen(false)}
        notifications={fullNotifications}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        isLoading={isLoading}
        onNotificationClick={handleNotificationClick}
        onLoadNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
      />
    </section>
  );
}

export default NotificationsUI;
