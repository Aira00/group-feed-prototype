<template>
    <div class="create-post-modal">
        <div class="modal-content">
            <h2>Nytt innlegg i {{ group.name }}</h2>
            
            <!-- Text area for post content -->
            <textarea 
                v-model="postContent" 
                placeholder="Hva tenker du på?"
                rows="4"
                class="post-textarea"
            ></textarea>

            <!-- Cancel and publish buttons -->
            <div class="modal-actions">
                <button @click="$emit('cancel')" class="cancel-btn">
                    Avbryt
                </button>
                <button 
                    @click="createPost" 
                    :disabled="!postContent.trim()"
                    class="submit-btn"
                >
                    Publiser
                </button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'CreatePost',
    props: {
        group: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            postContent: ''  // Store what user types
        }
    },
    methods: {
        // Create and send new post
        createPost() {
            if (this.postContent.trim()) {
                const newPost = {
                    id: Date.now().toString(),
                    content: this.postContent,
                    author: 'Aira Naveed', // Current user
                    likes: 0,
                    comments: [],
                    timestamp: new Date()
                };
                
                // Tell parent component about new post
                this.$emit('post-created', newPost);
                this.postContent = ''; // Clear text
            }
        }
    }
}
</script>

<style scoped>
.create-post-modal {
    background: white;
    border-radius: 8px;
    padding: 20px;
    width: 90%;
    max-width: 500px;
}

.post-textarea {
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 10px;
    font-family: inherit;
    resize: vertical;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 15px;
}

.cancel-btn {
    padding: 8px 16px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
}

.submit-btn {
    padding: 8px 16px;
    background: #2196f3;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.submit-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}
</style>