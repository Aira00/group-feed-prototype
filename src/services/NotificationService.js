// In a Flutter app this would use push notifications, dosen't work right now

export class NotificationService {
    constructor() {
        // Check if browser supports notifications
        this.isSupported = 'Notification' in window;
        // Check current permission status
        this.permission = this.isSupported ? Notification.permission : 'denied';
    }

    // Ask user for notification permission
    async requestPermission() {
        if (!this.isSupported) {
            console.warn('Notifications not supported in this browser');
            return false;
        }

        // Only ask if we haven't asked before
        if (this.permission === 'default') {
            this.permission = await Notification.requestPermission();
        }

        return this.permission === 'granted';
    }

    // Show notification when someone makes a new post
    async notifyNewPost(groupName, author, content) {
        // Only show if user allowed notifications
        if (this.permission !== 'granted') return;

        // Create the notification
        const notification = new Notification('Nytt innlegg i ' + groupName, {
            body: `${author}: ${content.substring(0, 50)}...`,
            icon: '/icon.png',
            badge: '/badge.png',
            tag: 'new-post', // Group similar notifications together
            requireInteraction: true
        });

        // When user clicks notification, focus the app
        notification.onclick = () => {
            window.focus();
            notification.close();
        };
    }

    // Show notification when someone likes your post
    async notifyNewLike(postAuthor, likerName) {
        // Only notify if it's your post and permissions are granted
        if (postAuthor === 'Aira Naveed' && this.permission === 'granted') {
            new Notification('Ny liker på ditt innlegg', {
                body: `${likerName} likte ditt innlegg`,
                icon: '/icon.png'
            });
        }
    }
}