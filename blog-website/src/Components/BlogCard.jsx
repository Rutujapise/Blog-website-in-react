import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => (
  <div className="col-md-4 mb-4">
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{blog.title}</h5>
        <p className="card-text">{blog.content.slice(0, 100)}...</p>
        <Link className="btn btn-primary btn-sm" to={`/${blog.id}`}>Read More</Link>
      </div>
    </div>
  </div>
);

export default BlogCard;
