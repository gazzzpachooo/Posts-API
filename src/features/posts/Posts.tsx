import React, { useState } from 'react'
import { usePosts } from './hooks/usePost'
import Post from './components/Post'
import './Posts.css'

function Posts() {
    const [limit, setLimit] = useState(3)
    const {posts, loading, error, createPost, updatePost, deletePost} = usePosts(limit)
    const [postTitle, setPostTitle] = useState('')
    const [postText, setPostText] = useState('')

    if (loading) {
        return <p>Загрузка...</p>
    }
    if (error) {
        return <p>{error}</p>
    }
  return (
    <div>
        <div className="forma-wrapper">
            <form className='forma' action="">
                <input type="text" placeholder='Заголовок поста' onChange={(e) => setPostTitle(e.target.value)}/>
                <textarea placeholder='Текст поста' onChange={(e) => setPostText(e.target.value)}></textarea>
                <button className='btn' onClick={() => setLimit(limit + 1)}>Прогрузить еще пост</button>
                <button type='submit' className='btn' onClick={() => createPost({title: postTitle, content: postText})}>Добавить пост</button>
            </form>
        </div>
       
        <h2>Список постов (кол-во постов {limit})</h2>
        <div className='posts-wrapper'>
            {posts.map((p) => (
                <div className='posts-container' key={p.id}>
                    <Post title={p.title} content={p.content} id={p.id} />
                    <button className='btn' onClick={() => deletePost(p.id)}>Удалить</button>
                </div>
                    
                
            ))}
        </div>
    </div>
  )
}

export default Posts