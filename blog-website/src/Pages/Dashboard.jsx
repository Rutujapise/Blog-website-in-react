import React, { useEffect, useState } from 'react';
import useBlog from '../hook/useBlog';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const { getBlogs } = useBlog(); 

  useEffect(() => {
    const localBlogs = getBlogs();
    setBlogs(localBlogs);
  }, []);


  return (
   <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>DASHBOARD</h2>
        <Link to="/add-new-blog" className="btn btn-primary">
          Add New Blog
        </Link>
      </div>

      {blogs.length > 0 ? (
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Blog Title</th>
              <th>Content</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, index) => (
              <tr key={blog.id || index}>
                <td>{index + 1}</td>
                <td>{blog.title}</td>
                <td>{blog.content}</td>
                <td>
                  <Link to={`/edit-blog/${blog.id}`} className="btn btn-success btn-sm me-2">
                    Edit
                  </Link>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(blog.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No blog yet</p>
      )}
    </div>
  );
};

export default Dashboard;
