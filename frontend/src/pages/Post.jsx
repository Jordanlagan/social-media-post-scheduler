import { useState, useEffect, Fragment } from 'react'
import { Link, useParams } from "react-router-dom";

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  const api_base = "http://localhost:3000"

  // fetch all posts from API
  useEffect(() => {
    fetch(`${api_base}/posts/${id}`)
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
          setPost(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      })
  }, [])

  console.log(post)

  return (
    <>
      <div className="main-container">
        {(post || loading == false || error == true) && (
          <Link to="/" className="flex items-center gap-2 post-link">
            <svg xmlns="http://www.w3.org/2000/svg" fill="#000000" width="8px" height="8px" viewBox="0 0 52 52" data-name="Layer 1" id="Layer_1"><path d="M50,24H6.83L27.41,3.41a2,2,0,0,0,0-2.82,2,2,0,0,0-2.82,0l-24,24a1.79,1.79,0,0,0-.25.31A1.19,1.19,0,0,0,.25,25c0,.07-.07.13-.1.2l-.06.2a.84.84,0,0,0,0,.17,2,2,0,0,0,0,.78.84.84,0,0,0,0,.17l.06.2c0,.07.07.13.1.2a1.19,1.19,0,0,0,.09.15,1.79,1.79,0,0,0,.25.31l24,24a2,2,0,1,0,2.82-2.82L6.83,28H50a2,2,0,0,0,0-4Z"/><script xmlns=""/></svg>
            Back
          </Link>
        )}
        <div className="social-media-post mt-16">
          {error ? (<>
            <p className="text-red-500">Error loading post</p>
          </>) : loading ? (<>
            <p className="">Loading</p>
          </>) : (<>
            <div className="post-container">
              {post && (
                <>
                  <p className="mb-4"><b>Scheduled date: {post.scheduled_date}</b></p>
                  <h1 className="mb-12 text-2xl font-bold tracking-tight text-heading md:text-4xl">{post.title}</h1>
                  <p>{post.content}</p>
                  <div className="post-photos flex flex-col md:flex-row gap-4 mt-4">
                    {post.photos && post.photos.length > 0 && (
                      post.photos.map((photo, index) => (
                        <div key={index} className="flex flex-col">
                          <figure>
                            <div className="post-photo rounded overflow-hidden">
                              <img className="w-full h-auto object-cover aspect-square" src={`${photo.image_url}`} alt="image description" />
                            </div>
                            <figcaption className="mt-1 text-xs text-center text-body text-gray-600">{photo.caption}</figcaption>
                          </figure>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          </>)}
        </div>
      </div>
    </>
  )
}

export default Post