import React from 'react';
import myPhoto from './assets/ROHIT 2.jpeg';
import myPhoto2 from './assets/ROHIT 3.jpeg';



function MyComponent() {

  return (
    <div id ="imgdiv">
      <img src={myPhoto} alt="" />
      <img src={myPhoto2} alt="" />
    </div>  
   

  );
}
export default MyComponent;