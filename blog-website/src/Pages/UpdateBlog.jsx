import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useBlog from '../hook/useBlog';

const UpdateBlog = () => {
  const { ID } = useParams();
  const navigate = useNavigate();
  const { getBlogById, updateBlog } = useBlog();
  const blog = getBlogById(ID);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (blog) {
      setTitle(blog.title);
      setContent(blog.content);
    }
  }, [blog]);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateBlog(ID, { id: ID, title, content });
    navigate('/');
  };

  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="container mt-5">
      <h2>Edit Blog</h2>
      <form onSubmit={handleUpdate}>
        <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="form-control mb-2" rows="5" value={content} onChange={e => setContent(e.target.value)} />
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
};

export default UpdateBlog;
