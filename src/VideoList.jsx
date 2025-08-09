import React from 'react'

const VideoList = (props) => {
    console.log(props.lio);
    
    

    let {thumbnailUrl,title}=props.lio
    
return (
  <div className="video-list-item" onClick={() => props.fun(props.lio)}>
    <img className="thumb" src={thumbnailUrl} alt={title} />
    <div className="thumb-info">
      <h4 className="thumb-title">{title}</h4>
      <div className="thumb-channel">Channel • 10K views</div>
    </div>
  </div>
)

}

export default VideoList