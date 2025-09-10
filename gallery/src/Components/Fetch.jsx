import React, { useEffect, useState } from 'react'
import './Fetch.css'
import {motion} from 'framer-motion'

const Fetch = () => {
const [user,setuser]=useState([])
    const fetchdata=()=>{
        fetch(`images.json`)
        .then((response)=>response.json())
        .then((data)=>setuser(data));
    }
    useEffect(()=>{
        fetchdata();
    },[]);
  return (
  <>
  <h2>Gallery</h2>
  <div className='outdiv'>

    {user.gallery ? user.gallery.map((item,index)=>(
        
        <motion.div className="card cards" key={index}
      
        whileHover={{scale:1.05}}
        transition={{duration:1}}
        whileTap={{scale:0.95,backgroundColor:"rgb(101, 150, 134)"}}
        drag
        dragConstraints={{top:-20,bottom:20,right:20,left:-20}}
        
        >
  <img src={item.url} class="card-img-top pic" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{item.id}</h5>
    <p class="card-text">{item.caption}</p>
    
  </div>
</motion.div>
      )) : (
        <p>Loading...</p>
      )
      }



  </div>
 
  
  
  </>
  )
}

export default Fetch