import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const CreatePost = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target); //append the image and caption to formData(key value pair)  this is use when we have name attribute in input field and we have to use the same key as backend
    // formData.append("image", image);
    // formData.append("caption", caption);this is also correct but we have to use the same key as backend

    try {
      const res = await axios.post(
        "http://localhost:3000/create_post",
        formData,
      );

      navigate("/feed");
    } catch (err) {
      console.log(err);
      alert("Error creating Post");
    }
  };

  return (
    <section className="create-post-section">
      <h1>Create Post</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          name="image"
          accept="image/*"
          placeholder="Upload Image"
          required
          onChange={(e) => setImage(e.target.files[0])}
        />
        <input
          type="text"
          name="caption"
          placeholder="Enter caption"
          required
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default CreatePost;
