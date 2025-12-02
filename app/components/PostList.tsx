import React from 'react'
import Link from 'next/link';
import { Post } from '../types/post';

interface PostList{
    posts: Post[]
}


function postList({posts}: PostList) {
  return (
    <div className="post-list">
      {
        posts.map((post) => (
          <div key={post.id} className="post-item">
            <h2><Link href={`posts/${post.id}`}>{post.title}</Link></h2>
          </div>
        ))
      }
    </div>
  )
}

export default postList