import { useState,useEffect } from "react";
import { Link } from "react-router-dom";


export default function Dashbord(){
    const[drop,setdrop]=useState(false);

    return(
        <>
         <div className="flex justify-evenly gap-2 mt-3 w-full  items-center">
    <h1 className="text-3xl font-bold"> Dashboard</h1>
    <nav>
        <ul className="list-none flex gap-4">
            <li className="bg-white flex items-center h-7 pl-3  rounded-2xl"> <img className="h-5 w-5" src="https://img.icons8.com/?size=100&id=XU3XKgdpT0qG&format=png&color=000000" ></img><input placeholder="search anything..."></input></li>
            <li><button className="bg-emerald-900 item rounded text-white" > Create</button></li>
            <li className="bg-white rounded items-center"><img className="h-6 w-6" src="https://img.icons8.com/?size=100&id=62atSgaif9UE&format=png&color=000000" ></img></li>
            <li  className="bg-white rounded items-center" ><img  className="h-6 w-6" src="https://img.icons8.com/?size=100&id=OyAcJAc1gSPh&format=png&color=000000"></img></li>
        </ul>
    </nav>
         </div>
         <div className="flex gap-2 h-96 w-full mt-3">
            <div className="w-180 h-96 bg-white rounded-lg ">
       <nav className="flex justify-evenly items-center">
   <h1 className="text-3xl font-bold">Overview</h1>
   <div className="relative ml-80 mt-1.5 inline-block  ">
   <button className=" h-10  rounded-full text-gray-500 border border-gray-500  w-28  bg-white" onClick={()=>setdrop(!drop)}>this month<span className="ml-2">{drop ? "▲" : "▼"}</span></button>
   {drop&&(
    <ul className="absolute top-full justify-center  list-none">
        <li className="flex justify-center hover:bg-white">this week</li>
        <li className="flex justify-center hover:bg-white">last month</li>
    </ul>
   )}
   </div>
       </nav>
         <div className=" flex mt-2 gap-0.5 items-center justify-evenly ml-1 rounded-lg h-40 bg-gray-200 w-177  ">
            <div className="bg-white rounded-lg pl-5 h-36 w-64">
                <div className="flex mt-2 gap-2">
    <img className="h-6 w-6" src="https://img.icons8.com/?size=100&id=j1b8nUSGHfe0&format=png&color=000000"></img>
    <p className="font-bold text-xl">Customers</p>
                </div>
                <div className="flex items-center mt-3 gap-3">
                    <p className="font-bold text-6xl">1293</p>
                    <p className="h-10 border rounded-lg pt-1 border-gray-200 bg-gray-200">36.8%</p>
                </div>
            </div>

 <div className=" rounded-lg pl-5 h-36 w-64 ">
                <div className="flex mt-2 gap-2">
    <img className="h-6 w-6" src="https://img.icons8.com/?size=100&id=209&format=png&color=000000"></img>
    <p className="font-bold text-xl">Balance</p>
                </div>
                <div className="flex items-center mt-2 gap-3">
                    <p className="font-bold text-6xl">256k</p>
                    <p className="h-10 border rounded-lg pt-1 border-gray-200 bg-gray-200">36.8%</p>
                </div>
            </div>

         </div>
         <div className="mt-5 ml-3">
            <p className="font-bold  ">857 new customers today</p>
            <p>send a welcom message to all new customers</p>
         </div>

         </div>
        <div className="bg-white w-60 rounded-lg">
            
        </div>
         </div>
        </>
    )
}