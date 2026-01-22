import React from 'react'
import Post from '../Components/Post'
import { useEffect ,useState} from 'react'

const IndexPage = () => {
  const [posts,setPosts]=useState([]);
  useEffect(()=>{
    fetch('http://localhost:8000/post').then(response=>{
      response.json().then(posts=>{
        setPosts(posts);
      });
    });
  },[]);
  return (
    <div>
      {posts.length > 0 && posts.map(post => (
  <Post key={post.id} {...post} />
))}
    </div>
  )
}

export default IndexPage
