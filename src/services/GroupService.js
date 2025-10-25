// Import our data models
import { Group, Post, User } from '../models/Group.js';

// Handles all group-related data and operations
export class GroupService {
    constructor() {
        console.log('GroupService started');
        
        // Sample data for demonstration
        // In real app, this would come from a server
        this.groups = [
            new Group('1', 'IT Avdelingen', 'IT', ['user1', 'user2'], [
                new Post('1', 'Velkommen til IT-avdelingens gruppe!', 'Ola Nordmann'),
                new Post('2', 'Husk backup av filer før helg', 'Kari Olsen', null, 3)
            ]),
            new Group('2', 'Markedsføring', 'Marketing', ['user3', 'user4'], [
                new Post('3', 'Ny kampanje starter på mandag', 'Per Hansen', null, 5)
            ])
        ];

        // Current logged-in user
        this.currentUser = new User('user1', 'Aira Naveed', 'IT');
        console.log('Sample data created:', this.groups);
    }

    // Get all groups (like calling an API)
    async getAllGroups() {
        return new Promise((resolve) => {
            // Simulate network delay
            setTimeout(() => {
                console.log('Returning groups:', this.groups);
                resolve(this.groups);
            }, 100);
        });
    }

    // Create a new post in a group
    async createPost(groupId, content, imageUrl = null) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const group = this.groups.find(g => g.id === groupId);
                if (group) {
                    const newPost = new Post(
                        Date.now().toString(), // Simple ID
                        content,
                        this.currentUser.name,
                        imageUrl
                    );
                    group.addPost(newPost);
                    resolve(newPost);
                }
            }, 200);
        });
    }

    // Add a like to a post
    likePost(groupId, postId) {
        const group = this.groups.find(g => g.id === groupId);
        if (group) {
            const post = group.posts.find(p => p.id === postId);
            if (post) {
                post.like();
                return true;
            }
        }
        return false;
    }

    // Get current user info
    getCurrentUser() {
        return this.currentUser;
    }
}