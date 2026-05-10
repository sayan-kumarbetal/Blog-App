import appwriteService from "../appwrite/configaration";
import { useNavigate, useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { Container, PostFrom, Button } from "../components";

function EditPost() {
  const [post, setPosts] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then(post => {
        if (post) {
          setPosts(post);
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      appwriteService
        .deletePost(post.$id)
        .then(status => {
          if (status) {
            appwriteService.deleteFile(post.featuredimage);
            navigate("/");
          } else {
            alert("Failed to delete post");
          }
        })
        .catch(error => {
          console.error("Delete error:", error);
          alert("Error deleting post: " + error.message);
        });
    }
  };

  return post ? (
    <div className="py-8">
      <Container>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Edit Post</h1>
          <Button bgColor="bg-red-500" onClick={deletePost}>
            Delete Post
          </Button>
        </div>
        <PostFrom post={post} />
      </Container>
    </div>
  ) : null;
}

export default EditPost;
