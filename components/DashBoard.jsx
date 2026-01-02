"use client";

import { useState } from "react";


const DashBoard = () => {
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [posts, setPosts] = useState([]);
  const [activeSection, setActiveSection] = useState("overview");
  const [editingPost, setEditingPost] = useState(null);

  const userName = "Zarish";
  const userEmail = "zarish@gmail.com";

  const sampleComments = [
    "Great post on React Hooks!",
    "Very helpful content!",
    "Loved this article 👏",
    "Nice explanation!",
  ];

  /* Create or Update Post */
  const handleCreatePost = (e) => {
    e.preventDefault();

    if (editingPost) {
      setPosts(
        posts.map((p) =>
          p.id === editingPost.id
            ? { ...p, title: postTitle, content: postContent }
            : p
        )
      );
      setEditingPost(null);
    } else {
      setPosts([
        {
          id: Date.now(),
          title: postTitle,
          content: postContent,
          createdAt: new Date().toLocaleString(),
        },
        ...posts,
      ]);
    }

    setPostTitle("");
    setPostContent("");
    setActiveSection("viewPosts");
  };

  /* Delete Post */
  const handleDeletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  /* Edit Post */
  const handleEditPost = (post) => {
    setEditingPost(post);
    setPostTitle(post.title);
    setPostContent(post.content);
    setActiveSection("createPost");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">TechBlog</h2>
        <ul className="sidebar-menu">
          <li onClick={() => setActiveSection("overview")}>📊 Overview</li>
          <li onClick={() => setActiveSection("createPost")}>📝 Create Post</li>
          <li onClick={() => setActiveSection("viewPosts")}>📂 View Posts</li>
          <li onClick={() => setActiveSection("comments")}>💬 Comments</li>
          <li onClick={() => setActiveSection("profile")}>👤 Profile</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <h1>Welcome Back,  👋</h1>
        </header>

        {/* Overview */}
        {activeSection === "overview" && (
          <section className="cards-section">
            <div className="card">
              <h3>Total Posts</h3>
              <p>{posts.length}</p>
            </div>
            <div className="card">
              <h3>Comments</h3>
              <p>120</p>
            </div>
            <div className="card">
              <h3>Followers</h3>
              <p>89</p>
            </div>
          </section>
        )}

        {/* Create Post */}
        {activeSection === "createPost" && (
          <section className="create-post-section">

            <h2>{editingPost ? "Edit Post" : "Create Post"}</h2>
            <form onSubmit={handleCreatePost}>
              <input
                type="text"
                placeholder="Post Title"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Post Content"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                required
              />
              <button type="submit">
                {editingPost ? "Update Post" : "Create Post"}
              </button>
            </form>
          </section>
        )}

        {/* View Posts */}
        {activeSection === "viewPosts" && (
          <section>
            <h2>My Posts</h2>
            {posts.length === 0 ? (
              <p>No posts yet.</p>
            ) : (
              <ul>
                {posts.map((post) => (
                  <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                    <small>{post.createdAt}</small>
                    <br />
                    <button onClick={() => handleEditPost(post)}>Edit</button>
                    <button onClick={() => handleDeletePost(post.id)}>
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Comments */}
        {activeSection === "comments" && (
          <section>
            <h2>Recent Comments</h2>
            <ul>
              {sampleComments.map((c, i) => (
                <li key={i}>💬 {c}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Profile */}
        {activeSection === "profile" && (
          <section>
            <h2>Profile</h2>
            <p>Name: {userName}</p>
            <p>Email: {userEmail}</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default DashBoard;
