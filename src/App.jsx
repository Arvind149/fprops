// import React from 'react'
// import Cart from './Cart'
// import Product from './Product'
// import Data from './Data'
// import JSON from './Data.json'

// const App = () => {
//   return (
//     <div>
//       <Data data1={<Cart data2={<Product data3={JSON}></Product>}></Cart>}></Data>
//     </div>
//   )
// }

// export default App
import React, { useState } from 'react'
import VIDEO from "./video.json"
import Container from './Container';

const App = () => {
  let  [state,setState]=useState(VIDEO)

  let [vid,setVid]=useState(state[0])


  let handlePlay=(max)=>{

    console.log(max);
    setVid(max.videoUrl)
  }

  
return (
  <>
  <div className="app">
    <Container fun={handlePlay} state={state} vid={vid}/>
  </div>
</>
)
}

export default App