import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePosts = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios.post("http://localhost:3000/createPost", formData).then((res) => {
      alert("Uploaded Post");
      navigate("/Feed");
    });
  };

  return (
    <section className="create-post-section">
      <h1>Create Posts</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" name="image" accept="image/*" />
        <input
          type="text"
          name="caption"
          placeholder="Enter Caption"
          required
        />
        <button type="submit"> Submit </button>
        <button
          onClick={() => navigate("/Feed")}
          style={{ marginTop: "10px" }}
        >
          See All Posts
        </button>
      </form>
    </section>
  );
};

export default CreatePosts;
