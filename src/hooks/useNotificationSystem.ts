import { useNotifications } from './useNotifications';
import { demoNotifications } from '../data/demoData';

export function useNotificationSystem() {
    return useNotifications({
        async fetchNotifications(page, limit) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            const start = (page - 1) * limit;
            const end = start + limit;
            const paginated = demoNotifications.slice(start, end);

            return {
                data: paginated,
                total: demoNotifications.length,
                totalPages: Math.ceil(demoNotifications.length / limit),
            };
        },
        maxPreviewItems: 5,
        onReadAll: () => {
            console.log('Read all clicked');
        },
    });
}
