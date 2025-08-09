// import React from 'react'

// const Product = (props) => {
//   console.log(props)
//   return (
//     <div>
//       {
//       props.data3.products.map((sam,index)=>{
//         console.log(sam)
//           return (
//             <img key={index} src={sam.images[0]} alt={`Product ${index}`} />
//           );
//       })
//       }
//     </div>
//   )
// }

// export default Product

import React from 'react';

const Product = (props) => {
  console.log(props); // props.data3 is an array now

  return (
    <div>
      {
        props.data3.map((product) => (
          <>
          <div id='id1'>
            <img src={product.image} alt={product.title} />
            <p style={{display: 'inline-block',width: '160px',
              margin: '10px',
              textAlign: 'center',
              verticalAlign: 'top' }}>{product.title}</p>
          </div>
          </>
        ))
      }
    </div>
  );
};

export default Product;
