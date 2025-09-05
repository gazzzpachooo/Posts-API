import React from 'react'
import type { PostType } from '../../../shared/UI/types'
import './Post.css'



function Post({title, content, id} : PostType) {
  return (
    <div className='single-post'>
        <strong>{title}</strong>
        <p>{content}</p>
    </div>
  )
}

export default Post