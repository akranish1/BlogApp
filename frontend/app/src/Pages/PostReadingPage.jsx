import { formatISO9075 } from 'date-fns';
import React, { useContext, useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { UserContext } from '../Components/UserContext';

const PostReadingPage = () => {
  const [postInfo, setPostInfo] = useState(null);
  const { userInfo } = useContext(UserContext);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:8000/post/${id}`)
      .then(res => res.json())
      .then(postInfo => setPostInfo(postInfo))
      .catch(err => console.error("Failed to fetch post:", err));
  }, [id]);

  // Show a loading state while fetching
  if (!postInfo) return <div>Loading post...</div>;

  const canEdit = userInfo?.id && postInfo?.author?._id && userInfo.id === postInfo.author._id;

  return (
    <div className='post-page'>
      <h1>{postInfo.title}</h1>
      <time>{formatISO9075(postInfo.createdAt)}</time>
      <div className="author">By @{postInfo.author?.username}</div>

      {canEdit && (
        <div className="edit-row">
          <Link className="edit-btn" to={`/edit/${postInfo._id}`}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
              <path d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z" />
            </svg>
            Edit
          </Link>
        </div>
      )}

      <div className="image">
        <img src={`http://localhost:8000/${postInfo.cover}`} alt="" />
      </div>

      <div className='content' dangerouslySetInnerHTML={{ __html: postInfo.content }} />
    </div>
  );
};

export default PostReadingPage;
