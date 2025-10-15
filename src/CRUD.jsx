// import React, { useEffect, useState } from "react";
// import axios from 'axios'


// const Crud=()=>{


//  const [Data,setData]=useState([])
//  const [editid, seteditid]=useState(null)


//     useEffect( ()=>{
//         axios.get("http://localhost:3000/hoote").then( (res)=>{

//             setData(res.data);
            
//         }).catch((err)=>{

//             console.log(err);
            
//         })

//     },[])

//     let del=(id)=>{

//         axios.delete(`http://localhost:3000/hoote/${id}`).then(()=>{
//             alert("Data Daleted")
//             setData( Data.filter((e)=> e.id !== id))
//         })


//     }

//     const openform=(user)=>{
//       seteditid (user)
//     }

//     return(
//         <>
//         {/* npm i axios */}
//         <h1>show data</h1>
//             {/* {
//                 Data.map((e)=>(
//                 <div>
//                     <h2>{e.name}</h2>
//                     <p>{e.carmodel}</p>
//                 </div>
//                 ))
//             } */}



//    <table border={5}>
//         <thead>
//           <tr>
//             <th>name</th>
//             <th>age</th>
//             <th>city</th>
//             <th>checkin</th>
//             <th>chekout</th>
//             <th>price</th>
//             <th>pepal</th>
//             <th>total</th>
//             <th>Delete</th>
//             <th>edit</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Data.map((e) => (
//             <tr key={e.id}>
//               <td>{e.name}</td>
//               <td>{e.age}</td>
//               <td>{e.city}</td>
//               <td>{e.checkin}</td>
//               <td>{e.chekout}</td>
//               <td>{e.price}</td>
//               <td>{e.pepal}</td>
//               <td>{e.price*e.pepal}</td>
//               <td onClick={()=>{del(e.id)}}>Delete</td>
//               <td onClick={()=>{del(e.id)}}>edit</td>

//             </tr>
//           ))}
//         </tbody>
//       </table>
//       {editid && (<h1>hello</h1>)}
//         </>
//     )
// }
// export default Crud


import React, { useEffect, useState } from "react";
import axios from 'axios'



const Crud=()=>{


 const [Data,setData]=useState([])
 const [edited,seteditid]=useState(null)
 const [formData, setformData]=useState({
     
             name:"",
             age:"",
             city:"",
             checkin:"",
             price:"",
             chekout:"",
             pepal:"",
             price:""
 
         })


 const changeinp=(e)=>{
            setformData({
                ...formData,
                [e.target.name]:e.target.value
    
            }
        )
        }


   const getData=()=>{

     axios.get("http://localhost:3000/hoote").then( (res)=>{

            setData(res.data);
            
        }).catch((err)=>{

            console.log(err);
            
        })
   }

    useEffect( ()=>{
       
      getData()
    },[])

    
    let del=(id)=>{

        axios.delete(`http://localhost:3000/hoote/${id}`).then(()=>{
            alert("Data Daleted")
            getData()
            
            // setData( Data.filter((e)=> e.id !== id))
        })
    


    }



    const openform=(user)=>{

      seteditid(user)
      setformData({
             name:user.name,
             age:user.age,
             city:user.city,
             checkin:user.checkin,
             chekout:user.chekout,
             pepal:user.pepal,
             price:user.price
      })

    }

    const handlupdata=(e)=>{
      e.preventDefault()
      axios.put(`http://localhost:3000/hoote/${edited.id}`)

    }

    return(
        <>
        {/* npm i axios */}
        <h1>show data</h1>
            {/* {
                Data.map((e)=>(
                <div>
                    <h2>{e.name}</h2>
                    <p>{e.carmodel}</p>
                </div>
                ))
            } */}



   <table border={5}>
        <thead>
          <tr>
             <th>name</th>
             <th>age</th>
             <th>city</th>
             <th>checkin</th>
             <th>chekout</th>
             <th>price</th>
             <th>pepal</th>
             <th>total</th>
             <th>Delete</th>
           <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {Data.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
               <td>{e.age}</td>
               <td>{e.city}</td>
               <td>{e.checkin}</td>
               <td>{e.chekout}</td>
               <td>{e.price}</td>
               <td>{e.pepal}</td>
               <td>{e.price*e.pepal}</td>
              <td onClick={()=>{del(e.id)}}>Delete</td>
              <td onClick={()=>{openform(e)}}>Edit</td>
            </tr>
          ))}
        </tbody>
      </table>


            { edited && ( 

        <form onSubmit={handlupdata}>
        enter name <input type="text"  name='name' value={formData.name} onChange={changeinp} /><br /> <br />
        enter age <input type="text"  name='age' value={formData.age} onChange={changeinp} /><br /> <br />

        enter city <input type="text"  name='city'value={formData.city} onChange={changeinp} /><br /> <br />
        enter checkin <input type="text"  name='checkin'value={formData.checkin} onChange={changeinp} /><br /> <br />
        enter chekout <input type="text"  name='chekout'value={formData.chekout} onChange={changeinp} /><br /> <br />
        enter pepal  <input type="text"  name='pepal'value={formData.pepal} onChange={changeinp} /><br /> <br />
        enter price  <input type="text"  name='price'value={formData.price} onChange={changeinp} /><br /> <br />





       

        
        <br /> <br />

        <button type="submit">updata</button>
        </form>



        )}

      


        </>
    )
}
export default Crud