import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Feed = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  // call the api to get all the posts
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get("http://localhost:3000/posts");
        setPosts(res.data.posts);
      } catch (err) {
        console.error(err);
        setPosts([]);
      }
    };
    fetchPost();
  }, []);

  const deletePost = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/posts/${id}`);
      // Refresh the posts list after deletion
      setPosts((prevPosts=>prevPosts.filter(post=>post._id !==id)));       
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="feed-section">
      <div className="feed-header">
        <h1>Posts</h1>
        <button onClick={() => navigate("/create_post")}>Add Post</button>
      </div>

      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt="Image" />
            <div className="post-content">
              <p>{post.caption}</p>
              <button onClick={() => deletePost(post._id)}>Delete</button>
            </div>
          </div>
        ))
      ) : (
        <p>No Posts Available</p>
      )}
    </section>
  );
};

export default Feed;
