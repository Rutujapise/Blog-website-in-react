import { useState } from 'react';

const useBlog = () => {
  const getBlogs = () => JSON.parse(localStorage.getItem('blogs')) || [];

  const [blogs, setBlogs] = useState(getBlogs());

  const saveBlog = (b) => {
    localStorage.setItem('blogs', JSON.stringify(b));
  };

  const addNewBlog = (data) => {
    const updated = [...getBlogs(), data];
    saveBlog(updated);
    setBlogs(updated);
  };

  const updateBlog = (id, updatedData) => {
    const updated = getBlogs().map(blog => blog.id === id ? updatedData : blog);
    saveBlog(updated);
    setBlogs(updated);
  };

  const getBlogById = (id) => {
    return getBlogs().find(blog => blog.id === id);
  };

  // ✅ FIX: return getBlogs so it can be used in Dashboard
  return { blogs, getBlogs, addNewBlog, updateBlog, getBlogById };
};

export default useBlog;
