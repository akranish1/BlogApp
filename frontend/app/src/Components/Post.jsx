import React from 'react'
import { formatISO9075 } from "date-fns";
import { Link } from 'react-router-dom';
const Post = ({_id,title,summary,content,cover,createdAt,author}) => {
  return (
    <div>
      <div className="post">
        <Link to={`/post/${_id}`}>
        <div className="image">
        <img src={`http://localhost:8000/${cover}`} alt="Image" />
        </div>
        </Link>
        
      <div className="text">
        <Link to={`/post/${_id}`}><h2>{title}</h2></Link>
        <p className="info">
          <a className="author">{author.username}</a>
          <time>{formatISO9075(createdAt)}</time>
        </p>
        <p className="summary">{summary}</p>
      </div>
      </div>
    </div>
  )
}

export default Post
