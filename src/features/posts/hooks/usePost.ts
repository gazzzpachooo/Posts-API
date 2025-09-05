import React, { useEffect, useState } from 'react'
import axios from 'axios'
import type { PostType } from '../../../shared/UI/types'



export function usePosts(limit = 5) {
    const [posts, setPosts] = useState<PostType[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const auth = {username: 'admin', password: "123"}
    const API_URL = "http://localhost:8000/api/posts"

    useEffect(() => {
        
        axios
        .get<PostType[]>(`${API_URL}` , {auth})
        .then((res) => {setPosts(res.data)})
        .catch((err) => {setError(`Ошибка получения данных ${err}`)})
        .finally(() => {setLoading(false)})
    },[limit])

    const createPost = async (newPost: Omit<PostType, "id" | "author">) => {
        try{
            const res = await axios.post<PostType>(
                API_URL,
                {
                    ...newPost,
                    author: 'Author'
                },
                {auth}
            )
            setPosts((prev) => [...prev, res.data])

            
        } catch(error : any){
            setError(error.massage)
        }
    }

    const updatePost = async (id: number, updateedPost: Partial<PostType>) => {
        try{
            const res = await axios.put<PostType>(
                `${API_URL}/${id}`,
                {
                    updateedPost
                },
                {auth}
            )
            setPosts((prev) => 
            prev.map((p) => (p.id === id ? res.data : p))
            )
        } catch(error : any){
            setError(error.massage)
        }
    }

    const deletePost = async (id: number) => {
        try{
            const res = await axios.delete(
                `${API_URL}/${id}`,
                {auth}
            )
            setPosts((prev) => 
            prev.filter((p) => p.id !== id)
            )
        } catch(error : any){
            setError(error.massage)
        }
    }


    return {posts, loading, error, createPost, updatePost, deletePost}
}