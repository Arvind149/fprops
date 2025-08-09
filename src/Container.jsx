import React from 'react'
import VideoList from './VideoList';
import VideoPlayer from './VideoPlayer';

const Container = ({state,vid,fun}) => {
    
  return (
  <div className="layout">
    <header className="topbar">
      <div className="logo">MyTube</div>
      <div className="search">
        <input placeholder="Search" />
        <button>🔍 </button>
      </div>
      <div className="actions"> <button className="upload">⬆</button> <div className="avatar">A</div> </div>
    </header>

    <div className="main">
      <aside className="sidebar">
        <h1>Welcome to Video Straming App</h1>
      </aside>

      <section className="player-col">
        <VideoPlayer vid={vid} />
      </section>

      <aside className="queue-col">
        { state.map((lio) => <VideoList key={lio.id || lio.videoUrl} fun={fun} lio={lio} />) }
      </aside>
    </div>
  </div>
)

}

export default Container