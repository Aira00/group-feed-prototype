<template>
    <div class="group-feed">
        <!-- Group header with name and info -->
        <header class="feed-header">
            <h1>{{ group.name }}</h1>
            <p class="department">Avdeling: {{ group.department }}</p>
            <p class="post-count">{{ group.posts.length }} innlegg</p>
        </header>

        <!-- List of all posts -->
        <div class="posts-container">
            <div v-for="post in group.posts" :key="post.id" class="post-card">
                
                <!-- The post content -->
                <div class="post-content">
                    <p class="post-text">{{ post.content }}</p>
                    <!-- Show image if post has one -->
                    <img v-if="post.imageUrl" :src="post.imageUrl" alt="Post image" class="post-image">
                </div>

                <!-- Author and time info -->
                <div class="post-meta">
                    <span class="author">Av {{ post.author }}</span>
                    <span class="timestamp">{{ formatDate(post.timestamp) }}</span>
                </div>

                <!-- Like and comment buttons -->
                <div class="post-actions">
                    <button 
                        @click="likePost(post.id)" 
                        class="like-btn"
                        :class="{ 'liked': post.likes > 0 }"
                    >
                        👍 {{ post.likes }}
                    </button>
                    <button class="comment-btn">
                        💬 Kommenter
                    </button>
                </div>
            </div>
        </div>

        <!-- Floating button to create new post -->
        <button @click="showCreatePost = true" class="create-post-btn">
            + Nytt innlegg
        </button>

        <!-- Popup for creating posts -->
        <div v-if="showCreatePost" class="modal-overlay">
            <CreatePost 
                :group="group"
                @post-created="handlePostCreated"
                @cancel="showCreatePost = false"
            />
        </div>
    </div>
</template>

<script>
// Import the create post component
import CreatePost from './CreatePost.vue';

export default {
    name: 'GroupFeed',
    components: {
        CreatePost
    },
    props: {
        group: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            showCreatePost: false  // Control popup visibility
        }
    },
    methods: {
        // Handle when user likes a post
        likePost(postId) {
            const post = this.group.posts.find(p => p.id === postId);
            if (post) {
                post.likes++;
            }
        },

        // Handle new post creation
        handlePostCreated(newPost) {
            this.group.posts.unshift(newPost); // Add to top
            this.showCreatePost = false; // Close popup
        },

        // Make dates look nice
        formatDate(date) {
            return new Date(date).toLocaleDateString('no-NO');
        }
    }
}
</script>

<style scoped>
.group-feed {
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
}

.feed-header {
    text-align: center;
    margin-bottom: 30px;
    border-bottom: 2px solid #e0e0e0;
    padding-bottom: 15px;
}

.department, .post-count {
    color: #666;
    margin: 5px 0;
}

.post-card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 15px;
    background: white;
}

.post-text {
    margin: 0 0 10px 0;
    line-height: 1.4;
}

.post-image {
    width: 100%;
    border-radius: 4px;
    margin-top: 10px;
}

.post-meta {
    font-size: 0.8em;
    color: #666;
    margin-bottom: 10px;
}

.post-actions {
    display: flex;
    gap: 10px;
}

.like-btn, .comment-btn {
    padding: 5px 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: white;
    cursor: pointer;
}

.like-btn.liked {
    background: #e3f2fd;
    border-color: #2196f3;
}

.create-post-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 15px 20px;
    background: #2196f3;
    color: white;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    font-size: 16px;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>