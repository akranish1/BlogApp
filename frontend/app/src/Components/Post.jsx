import React from 'react'

const Post = () => {
  return (
    <div>
      <div className="post">
        <div className="image">
        <img src="https://picsum.photos/id/13/300" alt="" />
      </div>
      <div className="text">
        <h2>How to Start A Blog in 2025</h2>
        <p className="info">
          <a className="author">Anish Kumar  </a>
          <time> 2025-09-15 00:42</time>
        </p>
        <p className="summary">My name is Scott Chow, and I am going to show you how to start blogging today. I have been building blogs and websites since 2002. In that time I have launched several of my own blogs, and helped hundreds of others do the same.</p>
      </div>
      </div>
    </div>
  )
}

export default Post
