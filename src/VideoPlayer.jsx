import React from 'react'

const VideoPlayer = ({vid}) => {
return (
  <div className="video-player">
    <video className="video-el" controls autoPlay muted src={vid}></video>
    <div className="video-meta">
      <h2 className="video-title">Video Title</h2>
      <div className="video-stats">123K views • 2 days ago</div>
    </div>
  </div>
)

}

export default VideoPlayer