import { useParams, Link } from 'react-router-dom';
import useBlog from '../hook/useBlog';
import { useEffect, useState } from 'react';

const BlogDetails = () => {
  const[b_Details,setB_Details]=useState([])
  const { ID } = useParams();
  const { getBlogById } = useBlog();
  // const blog = getBlogById(ID);


  function fetchData(){
    const getData =getBlogById(ID)
    setB_Details(getData)
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <div className="container mt-5">
      <h1>blog Details</h1>
      {b_Details ?(<> <h2>{b_Details.title}</h2> <p className='lead'>{b_Details.content} </p></>):(<h2> No such blog </h2>)}


      <h2>{blog.title}</h2>


      <p>{blog.content}</p>
      <Link to={`/update/${blog.id}`} className="btn btn-warning mt-3">Edit Blog</Link>
    </div>
  );
};

export default BlogDetails;
