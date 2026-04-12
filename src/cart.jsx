import { useState,useEffect } from "react";
import { BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer } from "recharts";

export default function Cart(){
  const [cart,setcart]=useState([]);
  const [loading,setloading]=useState(true);

useEffect(() => {
  const chart = async () => {
    try {
      const rep = await fetch('https://dummyjson.com/carts');
      const data = await rep.json();
      setcart(data.carts);
      setloading(false);
    } catch (err) {
      console.log("Error:", err); 
    }
  };
  chart(); 
}, []);
if (loading) {
  return (
    <div className="flex justify-center items-center py-40">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-emerald-900 rounded-full animate-spin"></div>
    </div>
  );
}
  const cartdata=cart.map(item=>{
    return {
      name: `User ${item.userId}`,
      orders:item.products.length,
      
    };
  });
 const ttlpro=cart.flatMap((item)=>item.products).reduce((total,pro)=> total+pro.quantity,0);

 const ttlcart=cart.length;
const ttluser = new Set(cart.map((item) => item.userId)).size;

    return(
<>
<div className="sm:w-full">
<div className="flex h-20 w-full  mt-2  ">
                <h2 className=" text-3xl ml-1 mt-3"> Cart Dashboard</h2>
                
              </div>
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 px-3">
                <div className="flex justify-evenly items-center bg-white rounded h-30 w-full">
                 
                <div >
                  <h1 className="text-xl"> Total Carts</h1>
                  <p className="text-xl mt-4 ml-5 " >{ttlcart}</p>
                  </div>
                 <div>
                   <img className="h-10 w-8" src="https://img.icons8.com/?size=100&id=40971&format=png&color=000000"></img>
                 </div>
                 </div>
               <div className="flex justify-evenly bg-white rounded items-center h-30 w-full">
                 
                <div >
                  <h1 className="text-xl"> Total Products</h1>
                  <p className="text-xl  mt-4 ml-5" >{ttlpro}</p>
                  </div>
                 <div>
                   <img className="h-10 w-8" src="https://img.icons8.com/?size=100&id=j5PYFoXh21gF&format=png&color=000000"></img>
                 </div>
                 </div>

 <div className="flex justify-evenly items-center rounded bg-white h-30 w-full">
                 
                <div >
                  <h1 className="text-xl"> Unique User</h1>
                  <p className="text-xl mt-4 ml-5" >{ttluser}</p>
                  </div>
                 <div>
                   <img className="h-10 w-8" src="https://img.icons8.com/?size=100&id=21441&format=png&color=000000"></img>
                 </div>
                 </div>

       
              </div>
              </div>

             <div className="mt-8 ml-1 bg-white rounded w-70% ">
    <ResponsiveContainer width="80%" height={250}>
    <BarChart data={cartdata}>
        <XAxis dataKey='name'/>
        <YAxis/>
        <Tooltip/>
        <Bar dataKey='orders' fill="#982598" />
    </BarChart>
</ResponsiveContainer>
</div>

</>
    )
}