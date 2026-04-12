import { useState,useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer } from "recharts";
import Cart from "./cart";

export default function Practice(){
  const [but,setbut]=useState(false);
  const[api,setapi]=useState([]);
  const navi=useNavigate();
  useEffect(()=>{
    fetch('https://dummyjson.com/products')
    .then(res=>res.json())
    .then(data=>setapi(data.products));
  },[]);
  const cartdata=api.slice(0,9).map((item,index)=>{
    return {
      money:item.price,
      name: `P${index + 1}`,
    }
  })

  return(
    <>
      <div className="flex flex-col lg:items-center mt-1 lg:flex-row lg:flex-wrap  'text-gray-400':text-black">
        
      <div className=" bg-white rounded-lg lg:rounded-2xl  mt-1  lg:h-80 lg:w-2xl">
        <nav className="flex items-center justify-evenly">
          <div><h1 className="mr-8 font-bold ">Overview</h1></div>
          <button className="border text-gray-500 rounded-lg mt-1.5 ml-24 full border-gray-500">this month</button>
        </nav>
        <div className="bg-white rounded mt-1.5  gap-2">
          <div className="bg-gray-200  pb-2 rounded-lg flex justify-evenly">
          <div className="bg-white items-center mt-1.5 md:w-44     rounded">
       <div className="flex items-center mt-2 ml-2 ">
        <img className="h-6  w-6" src="https://img.icons8.com/?size=100&id=j1b8nUSGHfe0&format=png&color=000000"></img>
        <h1 className="font-bold  text-2xl">Customers</h1>
       </div>
       <div className="flex gap-2 items-center mt-2 ml-4">
        <h1 className="font-bold  text-2xl">1293</h1>
        <p className=" border rounded-lg pl-2  w-14 border-gray-200 bg-gray-200">36.8%</p>
       </div>
       </div>
  
        <div >
       <div className="flex items-center mt-2 ml-4">
        <img className="h-6 w-6" src="https://img.icons8.com/?size=100&id=209&format=png&color=000000"></img>
        <h1 className="font-bold  text-2xl">Balance</h1>
       </div>
       <div className="flex gap-2 items-center mt-2 ml-4">
        <h1 className="font-bold  text-2xl">256k</h1>
        <p className=" border rounded-lg pl-2  w-14 border-gray-200 bg-gray-200">36.8%</p>
       </div>
       </div>
       </div>
 <div className="mt-5 ml-3">
            <p className="font-bold  ">857 new customers today</p>
            <p className="">send a welcom message to all new customers</p>
         </div>
        </div>   
      </div>
      <div className="bg-white  mt-2.5 pb-3   w-96 rounded-lg lg:rounded-2xl  md:ml-2 md:w-72 ">
        <h1 className="font-bold ml-1 text-2xl">New Products</h1>
        {api.slice(0,6).map((item) => (
    <div className="flex justify-evenly  hover:bg-gray-200 hover:rounded-lg hover:border-gray-500 items-center gap-1.5" key={item.key}>
   <div className="flex items-center gap-1.5"><img className="h-12 w-12" src={item.thumbnail}></img>
   <p className="text-sm font-bold ">{item.title.split(' ').slice(0, 2).join(' ')}</p></div>
   <p className="text-sm ml-10 font-bold">{item.price}</p>
    </div>
  ))}
        </div>
<div className="bg-white mt-1 lg:w-2xl lg:rounded-2xl">
  <nav className="flex justify-evenly mt-1">
    <h1 className="text-xl font-bold text-gray-500">Product view</h1>
    <button className="flex items-center justify-evenl border-gray-400 border text-gray-500 rounded-2xl w-28 ">last 7 days <img className="h-5 w-5" src="https://img.icons8.com/?size=100&id=85018&format=png&color=000000"></img></button>
  </nav>
<div className="flex items-center mt-4 mr-3 lg:ml-1">
  <h1 className="text-2xl font-bold text-gray-500">$10.2m</h1>
<ResponsiveContainer width='80%' height={180}>
  <BarChart data={cartdata}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="money" fill="#e5e7eb" />
  </BarChart>
</ResponsiveContainer>
</div>

</div>


      </div>
    </>
  )
}