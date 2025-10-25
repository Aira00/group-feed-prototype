// Main starting point for our Vue app

import { GroupService } from './services/GroupService.js';
import GroupFeed from './components/GroupFeed.vue';

// Get Vue's createApp function
const { createApp } = Vue;

// Create our main Vue application
const app = createApp({
    name: 'GroupFeedApp',
    data() {
        return {
            groups: [],          // All groups from server
            currentGroup: null,  // Group we're looking at
            isLoading: true,     // Show loading screen
            groupService: new GroupService() // Data handler
        }
    },
    components: {
        GroupFeed
    },
    async mounted() {
        // This runs when app loads
        try {
            // Get groups from service
            this.groups = await this.groupService.getAllGroups();
            
            // Show first group by default
            if (this.groups.length > 0) {
                this.currentGroup = this.groups[0];
            }
            
            this.isLoading = false;
        } catch (error) {
            console.error('Failed to load groups:', error);
            this.isLoading = false;
        }
    },
    methods: {
        // Switch to different group
        selectGroup(group) {
            this.currentGroup = group;
        }
    }
});

// Connect Vue to our HTML
app.mount('#app');