import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Post = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);



    axios.post('http://localhost:3000/create-post', formData)
      .then(res => {
        console.log(res.data);
        navigate('/feed');
      })
      .catch(err => console.log(err))
  }

  return (
    <div>
      <section className='post-section'>
        <h1>Create Post</h1>

        <form onSubmit={handleSubmit} >

          <input type="file" name='image' accept='image/*' />

          <textarea   name="content" placeholder='Content' required></textarea>

          <button type='submit'>Submit</button>

        </form>
      </section>
    </div>
  )
}

export default Post

