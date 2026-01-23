function PostPhoto({ 
  photoObj, 
  showCaption = false, 
  size = 120, 
  parentClassString = "post-photo rounded overflow-hidden", 
  imgClassString = "w-full h-auto aspect-square object-cover", 
  altText = "scheduled post photo",
  keyVal = null,
}) {

  return (
    <div key={keyVal} className="flex flex-col">
      <figure style={{maxWidth: size}}>
        <div className={`${parentClassString}`} style={{ maxWidth: size, maxHeight: size, minWidth: size, minHeight: size }}>
          <img className={imgClassString} src={`${photoObj.image_url}`} alt={altText} />
        </div>
        {showCaption && (
          <figcaption className="mt-1 text-xs text-center text-bod text-gray-600">{photoObj.caption}</figcaption>
        )}
      </figure>
    </div>
  )
}

export default PostPhoto