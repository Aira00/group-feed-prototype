// Data models for our group system

// Represents a group in the intranet
export class Group {
    constructor(id, name, department, members = [], posts = []) {
        this.id = id;           // Unique ID for the group
        this.name = name;       // Display name
        this.department = department; // Which department
        this.members = members; // List of member IDs
        this.posts = posts;     // List of posts in this group
    }

    // Add a new post to this group
    addPost(post) {
        this.posts.unshift(post); // Add to beginning (newest first)
    }

    // Count how many posts this group has
    getPostCount() {
        return this.posts.length;
    }
}

// Represents a single post in a group
export class Post {
    constructor(id, content, author, imageUrl = null, likes = 0, comments = []) {
        this.id = id;
        this.content = content;     // The post text
        this.author = author;       // Who wrote it
        this.imageUrl = imageUrl;   // Optional image
        this.likes = likes;         // Number of likes
        this.comments = comments;   // List of comments
        this.timestamp = new Date(); // When it was posted
    }

    // Increase like count by 1
    like() {
        this.likes++;
    }

    // Add a comment to this post
    addComment(comment) {
        this.comments.push(comment);
    }
}

// Represents a user in the system
export class User {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
}














