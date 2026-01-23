import { useState, useEffect, Fragment } from 'react'
import { Link } from "react-router-dom";
import PostPhoto from "@/components/PostPhoto";
import {APIProvider, Map, Marker } from '@vis.gl/react-google-maps';

// import React from 'react';
// import {createRoot} from 'react-dom/client';
// import {APIProvider, Map} from '@vis.gl/react-google-maps';

// const App = () => (
  // <APIProvider apiKey={API_KEY}>
  //   <Map
  //     style={{width: '100vw', height: '100vh'}}
  //     defaultCenter={{lat: 22.54992, lng: 0}}
  //     defaultZoom={3}
  //     gestureHandling='greedy'
  //     disableDefaultUI
  //   />
  // </APIProvider>
// );

// const root = createRoot(document.querySelector('#app'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

function PropertiesIndex() {
  const API_KEY = "";
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  const api_base = "http://localhost:3000"

  // fetch all posts from API
  useEffect(() => {
    fetch(`${api_base}/properties`)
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
          setProperties(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      })
  }, [])
  
  console.log(properties)

  // const buildPostHtml = (post) => {
  //   const featuredPhoto = post.photos && post.photos.length > 0 ? post.photos[0] : false;

  //   return (
  //     <Link className="post-inner flex gap-4 mb-12 rounded flex-col-reverse md:flex-row" to={`post/${post.id}`}>
  //       <div className="post-title flex flex-col justify-between">
  //         <div className="post-top">
  //           <p className="scheduled-date mb-2">
  //             <b className="mr-2">Scheduled Date:</b>
  //             <span>{post.scheduled_date}</span>
  //           </p>
  //           <p className="post-link font-bold text-xl">
  //             {post.title}
  //           </p>
  //         </div>
  //         <div className="post-bottom flex">
  //           <p className="post-content line-clamp-2">
  //             {post.content}
  //           </p>
  //         </div>
  //       </div>
  //       {featuredPhoto && (
  //         <PostPhoto photoObj={featuredPhoto} />
  //       )}
  //     </Link>
  //   )
  // }

  return (
    <>
      
      <div className="main-container posts-index">
        <div className="social-media-posts">
          {error ? (<>
            <p className="text-red-500">Error loading posts</p>
          </>) : loading ? (<>
            <p className="">Loading</p>
          </>) : (<>
            <div className="map-container" >
              <APIProvider apiKey={API_KEY}>
                <Map
                  style={{width: '100vw', height: '100vh'}}
                  defaultCenter={{lat: 22.54992, lng: 0}}
                  defaultZoom={3}
                  gestureHandling='greedy'
                  disableDefaultUI
                >
                  {properties && properties.length && (properties.map((property, index) => {
                    return (
                      <Fragment key={index}>
                        <Marker position={{lat: Number.parseFloat(property.latitude), lng: Number.parseFloat(property.longitude)}} />
                      </Fragment>
                    )
                  }))}
                </Map>
              </APIProvider>
            </div>
          </>)}
        </div>
      </div>
    </>
  )
}

export default PropertiesIndex