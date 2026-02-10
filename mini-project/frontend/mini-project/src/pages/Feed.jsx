import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [post, setPost] = useState([])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/posts/${id}`)
            setPost(prev => prev.filter(item => item._id !== id))
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then(res => setPost(res.data.posts))
            .catch(err => console.log(err))
    }, [])
    return (
        <div>

            <section className='feed-section'>
                <h1>Feed</h1>
                {post.map((item) => (
                    <div key={item._id} className='post-card'>
                        <img src={item.imageUrl} alt='post' />
                        <p>{item.content}</p>
                        <button className="del" onClick={() => handleDelete(item._id)}>
                            Delete
                        </button>
                    </div>
                ))}

            </section>
        </div>
    )
}

export default Feed
