
import { useState,useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Cart from "./cart";
import Practice from "./dash";
import Mobile from "../mobile";
import Product from "./product";

export default function Nav({setmood}){
  const [but,setbut]=useState(false);
  const navi=useNavigate();

  return(
    <>
  <div className=" w-full">
      <nav className="flex justify-evenly mt-1 w-full ">
        <button className="block  sm:hidden lg:hidden"  onClick={()=>setbut(!but)}><span className="block  w-6 h-1 bg-gray-800"></span>
      <span className="block  w-6 h-1 bg-gray-800"></span>
      <span className="block  w-6 h-1 bg-gray-800"></span></button>

        <h1 className="font-bold text-2xl hidden sm:block">Dashboard</h1>
        <ul className="flex items-center gap-4 ml-5 ">
          <li><input className="border w-36 border-gray-400 bg-white text-gray-500 rounded-full pl-1.5" placeholder="search..."></input></li>
          <li><button>Create</button></li>
          <li><img className=" w-8 h-6" src="https://img.icons8.com/?size=100&id=62atSgaif9UE&format=png&color=000000"></img></li>
          <li><img className="w-8 h-8" src="https://img.icons8.com/?size=100&id=OyAcJAc1gSPh&format=png&color=000000"></img></li>
        </ul>
      </nav>
      <div className={`fixed top-0 left-0 h-full w-52 bg-gray-200 shadow-lg transform transition-transform duration-300 z-50 ${
  but ? "translate-x-0" : "-translate-x-full"
}`}>
        <div className="flex flex-col items-center  font-bold text-2xl gap-2 justify-evenly ">
   <button onClick={()=>{navi('/');setbut(false)}}>Dashboard</button>
   <button onClick={()=>{navi('/product');setbut(false)}}>Products</button>
   <button onClick={()=>{navi("/cart");setbut(false)}}>Cart</button>
   <button className="bg-white text-black w-18 cursor-pointer  text-lg rounded" onClick={()=>{navi('/sign');setbut(false)}}>Sign in</button>
   <div className="flex flex-col items-center mt-72 pt-3 gap-5 bg-white w-14 h-24 rounded-full">
    <button onClick={()=>{setmood(true);setbut(false);}} >
      <img className="h-6 w-6 cursor-pointer" src="https://img.icons8.com/?size=100&id=45474&format=png&color=000000" />
    </button>
    <button onClick={()=>{setmood(false);setbut(false);}}>
      <img className="h-6 w-6 cursor-pointer" src="https://img.icons8.com/?size=100&id=bjHY26MVCIVX&format=png&color=000000" />
    </button>
  </div>
        </div>

      </div>
      </div>
      </>
  )
};