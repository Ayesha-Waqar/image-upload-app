import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Feed = () => {
  const [post, setPosts] = useState([]);
   const navigate = useNavigate();
  useEffect(() => {
    axios.get("http://localhost:3000/createPost").then((res) => {
      // console.log(res)
      setPosts(res.data.posts);
    });
  }, []);
  return (
    <section className="feed-section">
      {post.length > 0 ? (
        post.map((post) => {
          return (
            <div key={post._id} className="posts">
              <img src={post.image} alt="broken img" />
              <p>{post.caption}</p>
            </div>
          );
        })
      ) : (
        <h1 className="no-posts">No posts available</h1>
      )}
       <button
          onClick={() => navigate("/createPosts")}
          style={{ marginTop: "10px" }}
        >
          Back 
        </button>
    </section>
  );
};
export default Feed;
