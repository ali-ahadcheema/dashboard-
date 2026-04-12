import React from "react";
import { useState } from "react";
import { Link, useNavigation } from "react-router-dom";
import Cart from "./cart";
import { Routes,Route } from "react-router-dom";
import Practice from "./dash";
import Sign from "./signup";
import Product from "./product";
import { Navigate,useNavigate } from "react-router-dom";



export default function Content({mood,setmood}){

const navi=useNavigate();
  const[signbuton,setbuton]=useState(false);
 
 const change=mood?"bg-gray-900 text-gray-500":"bg-gray-200 text-gray-900"
 
    
    return(
        <>
        
        <div className={`grid  bg-gray-200 grid-cols-12 min-h-screen gap-1 ${change}`}>
        
         
            <div className="col-span-2  ml-0.5  justify-center    h-screen hidden md:block  ">
                     <img className=" lg:h-16 ml-13 mt-1 pb-1 w-16" src="https://img.icons8.com/?size=100&id=pB77uEobJRjy&format=png&color=000000"></img>
               <nav className="flex flex-col mt-8 justify-center gap-5 list-none">
               <li>
  <Link className="ml-4 flex h-10 w-40 items-center gap-5 rounded text-lg text-gray-400 hover:bg-white hover:text-black transition duration-300 group" to="/" >
    <svg  className="h-6 w-6 ml-3 text-gray-400 group-hover:text-black"fill="currentColor" viewBox="0 0 24 24" > <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
    </svg> <span>Dashboard</span>
  </Link></li>
  <li>
  <Link className="ml-4 flex h-10 w-40 items-center gap-5 text-lg rounded text-gray-400 hover:bg-white hover:text-black transition duration-300 group" to="/product" >
    <svg  className="h-6 w-6 ml-3 text-gray-400 group-hover:text-black"fill="currentColor" viewBox="0 0 24 24" > <path d="M3 3h18v4H3V3zm2 6h14l-1.5 12h-11L5 9z"/>
    </svg> <span>Product</span>
  </Link></li>
       <li>
  <Link className="ml-4 flex h-10 w-40 items-center gap-5 rounded text-lg text-gray-400 hover:bg-white hover:text-black transition duration-300 group" to="/Cart" >
    <svg  className="h-6 w-6 ml-3 text-gray-400 group-hover:text-black"fill="currentColor" viewBox="0 0 24 24" >   <path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm0 10c-2.76 0-5-2.24-5-5h2c0 1.66 1.34 3 3 3s3-1.34 3-3h2c0 2.76-2.24 5-5 5z"/>
    </svg> <span>Carts</span>
  </Link></li>
  <li>
  <button className="bg-white text-black w-18 cursor-pointer   ml-12 text-lg rounded" onClick={()=>{navi('/sign')}}>Log in</button>
  </li>
               </nav>
               
               
                <div className="flex flex-col mt-13 mr-14 items-center gap-10">
  
  <div className="bg-white  cursor-pointer rounded-full justify-center items-center h-8 w-9">
    <img className="h-6 ml-1.5 mt-1 w-6" src="https://img.icons8.com/?size=100&id=OyAcJAc1gSPh&format=png&color=000000" />
  </div>

  <div className="flex flex-col items-center  pt-3 gap-5 bg-white w-14 h-24 rounded-full">
    <button onClick={()=>setmood(true)}>
      <img className="h-6 w-6 cursor-pointer" src="https://img.icons8.com/?size=100&id=45474&format=png&color=000000" />
    </button>
    <button onClick={()=>setmood(false)}>
      <img className="h-6 w-6 cursor-pointer" src="https://img.icons8.com/?size=100&id=bjHY26MVCIVX&format=png&color=000000" />
    </button>
  </div>
</div>
            </div>
            <div className="md:col-span-10 col-span-12  border-b min-h-screen ">
              
       <Routes>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/" element={<Practice/>} />
        <Route path="/sign" element={<Sign/>}/>
        <Route path="/product" element={<Product/>}/>
       </Routes>
            </div>
            
        </div>
        
        </>
    )
}