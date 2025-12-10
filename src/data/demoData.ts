import { Notification } from '../types';

export const demoNotifications: Notification[] = [
    {
        id: '1',
        title: "Welcome to Syntaxility!",
        message: "Thanks for joining our platform. Here's a quick tour of your new dashboard features.",
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        read: false,
        type: 'success',
        url: '/dashboard/onboarding'
    },
    {
        id: '2',
        title: "New feature: Notification System",
        message: "Your new notification bell is now live! Check out the full list anytime.",
        timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
        read: false,
        type: 'info'
    },
    {
        id: '3',
        title: "Payment successful",
        message: "Your subscription has been renewed for $29.99. Receipt sent to your email.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        read: true,
        type: 'success',
        url: '/billing/receipt'
    },
    {
        id: '4',
        title: "Security alert",
        message: "New device logged in from San Francisco, CA. Was this you?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
        read: false,
        type: 'warning',
        url: '/security/devices'
    },
    {
        id: '5',
        title: "Team update",
        message: "John Doe invited you to collaborate on 'Q4 Marketing Campaign' project.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
        read: true,
        type: 'info'
    },
    {
        id: '6',
        title: "System maintenance",
        message: "Scheduled maintenance tonight at 2 AM PST. Less than 15 minutes downtime expected.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
        read: true,
        type: 'warning'
    },
    {
        id: '7',
        title: "New comment on your post",
        message: "Sarah Wilson commented on your post 'React 19 Performance Tips': 'Great insights!'",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
        read: false,
        type: 'info',
        url: '/posts/react-19-tips'
    },
    {
        id: '8',
        title: "API rate limit warning",
        message: "You're approaching your monthly API limit of 10,000 requests. Upgrade for more.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        read: true,
        type: 'warning',
        url: '/billing/upgrade'
    },
    {
        id: '9',
        title: "Documentation updated",
        message: "Notification UI docs have been updated with TypeScript examples and new props.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        read: true,
        type: 'info',
        url: '/docs/notifications'
    },
    {
        id: '10',
        title: "New follower",
        message: "Michael Chen started following you. Check out their recent TypeScript articles.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        read: false,
        type: 'success'
    },
    {
        id: '11',
        title: "Invoice overdue",
        message: "Invoice #INV-4567 is now 3 days overdue. Please update your payment method.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4), // 4 days ago
        read: false,
        type: 'error',
        url: '/billing/invoices'
    },
    {
        id: '12',
        title: "Beta feature available",
        message: "AI-powered code suggestions are now available in beta. Try it in your editor!",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
        read: true,
        type: 'success',
        url: '/beta/ai-suggestions'
    },
    {
        id: '13',
        title: "Profile picture updated",
        message: "Your profile picture has been successfully updated and is now live.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'success'
    },
    {
        id: '14',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '15',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '16',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '17',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '18',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '19',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '20',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '21',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '22',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '23',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '24',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '25',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '26',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '27',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '28',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '29',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '30',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '31',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '32',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '33',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
    {
        id: '34',
        title: "New course recommendation",
        message: "Based on your React activity, try 'Advanced Next.js 15 Patterns' next.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        read: false,
        type: 'info',
        url: '/courses/nextjs-advanced'
    },
    {
        id: '35',
        title: "Weekly digest",
        message: "Your weekly summary: 5 new followers, 23 reactions, 2 new projects started.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        read: true,
        type: 'info'
    },
];

// Generate more notifications for pagination testing (pages 2+)
// data/demoData.ts - FIXED duplicate IDs
export const generateExtendedNotifications = (page: number, limit: number): Notification[] => {
    const baseNotifications = [...demoNotifications];
    const startIndex = (page - 1) * limit;

    // Unique IDs for extended notifications
    const olderNotifications = Array.from({ length: limit }, (_, i) => {
        const globalIndex = startIndex + i;
        return {
            id: `ext-${globalIndex.toString().padStart(4, '0')}`, // Unique: ext-0015, ext-0016...
            title: `Activity update #${globalIndex + 1}`,
            message: `Someone interacted with your content ${globalIndex + 1} items ago.`,
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * (10 + Math.floor(globalIndex / 10))),
            read: Math.random() > 0.3,
            type: (['info', 'success', 'warning'] as const)[Math.floor(Math.random() * 3)],
        };
    });

    // Combine without duplicates
    const allNotifications = [
        ...baseNotifications,
        ...olderNotifications
    ];

    return allNotifications.slice(startIndex, startIndex + limit);
};

