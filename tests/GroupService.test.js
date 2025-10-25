import { GroupService } from '../src/services/GroupService.js';

// Test creating a new post
test('createPost adds new post to the correct group', async () => {
  // Create service and get test data
  const service = new GroupService();
  const groups = await service.getAllGroups();
  const group = groups[0];
  const initialCount = group.posts.length;

  // Create a new post
  const newPost = await service.createPost(group.id, 'Testinnlegg fra Jest');
  
  // Check that the post was added correctly
  expect(group.posts.length).toBe(initialCount + 1);
  expect(group.posts[0].content).toBe('Testinnlegg fra Jest');
});

// Test liking a post
test('likePost increments like counter', async () => {
  // Create service and get test data
  const service = new GroupService();
  const groups = await service.getAllGroups();
  const group = groups[0];
  const post = group.posts[0];
  const oldLikes = post.likes;

  // Like the post
  service.likePost(group.id, post.id);

  // Check that likes increased by 1
  expect(post.likes).toBe(oldLikes + 1);
});
