import { useState, useEffect, Fragment } from 'react'
import { Link } from "react-router-dom";

function PostsIndex() {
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

  const buildPostHtml = (post) => {
    const featuredPhoto = post.photos && post.photos.length > 0 ? post.photos[0] : false;

    return (
      <Link className="post-inner flex gap-4 mb-12 rounded flex-col-reverse md:flex-row" to={`post/${post.id}`}>
        <div className="post-title flex flex-col justify-between">
          <div className="post-top">
            <p className="scheduled-date mb-2">
              <b className="mr-2">Scheduled Date:</b>
              <span>{post.scheduled_date}</span>
            </p>
            <p className="post-link font-bold text-xl">
              {post.title}
            </p>
          </div>
          <div className="post-bottom flex">
            <p className="post-content line-clamp-2">
              {post.content}
            </p>
          </div>
        </div>
        {featuredPhoto && (
          <div className="post-photo rounded overflow-hidden">
            <figure>
              <img className="w-full h-auto aspect-square object-cover" src={`${featuredPhoto.image_url}`} alt="image description" />
              {/* <figcaption className="mt-1 text-xs text-center text-body">{featuredPhoto.caption}</figcaption> */}
            </figure>
          </div>
        )}
      </Link>
    )
  }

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
              <h1 className="mb-12 text-4xl font-bold tracking-tight text-heading md:text-5xl lg:text-6xl">Scheduled Posts</h1>
              {posts.map((post) => (
                <Fragment key={post.id}>
                  {buildPostHtml(post)}
                </Fragment>
              ))}
            </div>
          </>)}
        </div>
      </div>
    </>
  )
}

export default PostsIndex