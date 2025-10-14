import React from "react";


const Map=()=>{
    // const name=["anil","sunil","rahul","sahil","lakki","rohit","mohit"];

    let Student=[
        {id:1,name:"anil",age:22,city:"delhi"},
        {id:2,name:"sunil",age:23,city:"noida"},
        {id:3,name:"rahul",age:24,city:"gurgaon"},
        {id:4,name:"sahil",age:25,city:"faridabad"},
        {id:5,name:"lakki",age:26,city:"banglore"},
        {id:6,name:"rohit",age:27,city:"pune"},
        {id:7,name:"mohit",age:28,city:"mumbai"},
    ]
    return( 
        <>
        <h1>map function</h1>
        
        <ol>
        {
            Student.map((item)=>(
            <li key={item.id}> name {item.name} is:{item.age} city:{item.city}</li>
              )  )
        }


        </ol>
      
        </>
    )
}       
export default Map;