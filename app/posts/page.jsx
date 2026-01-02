"use client";

const dummyPosts = [
  {
    id: 1,
    title: "Understanding React Hooks",
    content:
      "React Hooks allow you to use state and lifecycle features in functional components. Hooks like useState and useEffect make code cleaner and reusable.",
  },
  {
    id: 2,
    title: "JavaScript Closures Explained",
    content:
      "Closures give you access to an outer function’s scope from an inner function. They are widely used in callbacks and async programming.",
  },
  {
    id: 3,
    title: "Future of Artificial Intelligence",
    content:
      "AI is transforming industries through automation, machine learning, and deep learning. The future includes smart assistants and autonomous systems.",
  },
  {
    id: 4,
    title: "Getting Started with Node.js",
    content:
      "Node.js allows JavaScript to run on the server. It is fast, scalable, and widely used for backend development.",
  },
];

const PostsPage = () => {
  return (
    <div className="posts-container">
      <h1>
  <span className="latest-text">Latest</span>{" "}
  <span className="tech-text">Tech  Posts</span>{" "}
 
</h1>


      <div className="posts-list">
        {dummyPosts.map((post) => (
          <div key={post.id} className="post-card">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsPage;
