import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Post from './pages/Post'
import Feed from './pages/Feed'


const App = () => {

 

  return (
    <>

      
     <Routes>
        <Route path='/create-post' element={<Post />} />
        <Route path='/feed' element={<Feed />} />
      </Routes>
     

    </>
  )
}

export default App
