import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  const api_base = "http://localhost:3000"

  // fetch all posts from API
  useEffect(() => {
    fetch(`${api_base}/posts`)
      .then((response) => {
        console.log(response);
        if (!response.ok) {
          setError(true);
          setLoading(false);
          return null;
        }
        return response.json()
      })
      .then((data) => {
        if (data) {
          setPosts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      })
  }, [])
  
  console.log(posts)

  return (
    <>
      <div className="main-container">
        <div className="social-media-posts">
          {error ? (<>
            <p className="text-red-500">Error loading posts</p>
          </>) : loading ? (<>
            <p className="">Loading</p>
          </>) : (<>
            <div className="post-container">
              {posts.map((post) => (
                <>
                  <div className="post-title">
                    <a onClick={() => console.log(`You clicked on post ${post.id}`)}>
                      {post.title}
                    </a>
                    <p className="post-content">
                      {post.content}
                    </p>
                    <p className="scheduled-date">
                      <b className="mr-2">Scheduled Date:</b>
                      <span>{post.scheduled_date}</span>
                    </p>
                  </div>
                </>
              ))}
            </div>
          </>)}
        </div>
      </div>
    </>
  )
}

export default App
