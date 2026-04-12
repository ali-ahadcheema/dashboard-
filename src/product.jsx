import { useState,useEffect } from "react";




export default function Product(){
    const[product,setproduct]=useState([]);
    const[loading,setloading]=useState(true);

    useEffect(()=>{
        fetch('https://dummyjson.com/products')
        .then(repo=>repo.json())
       .then(data=>{
        setproduct(data.products)
       setloading(false);
       })
    },[]);
if (loading) {
  return (
    <div className="flex justify-center items-center py-40">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-emerald-900 rounded-full animate-spin"></div>
    </div>
  );
}

  const totalCategories = [...new Set(product.map((p) => p.category))].length;
  const totalStatuses = [...new Set(product.map((p) => p.availabilityStatus))].length;
    return(
        <>
<div>
    <h1 className="font-bold text-2xl mt-1.5">Products</h1>
    <div className="flex  justify-evenly mt-10">
        <div className="box border bg-white rounded shadow lg:w-32 ">
            <h1 className="ml-2">Total product</h1>
        <p className="ml-2">{product.length}</p>
        </div>
        <div  className="box border rounded bg-white shadow lg:w-32">
            <h1  className="ml-2">Total product</h1>
        <p  className="ml-2">{totalCategories}</p>
        </div>
        <div  className="box border rounded bg-white shadow  lg:w-32">
            <h1 className="ml-2" >Total product</h1>
        <p className="ml-2" >{totalStatuses}</p>
        </div>
    </div>
    <div className="mt-9 ">
        <nav className="flex justify-evenly mt-3 bg-emerald-900 text-white ">
            <h1>product</h1>
            <div className="flex gap-13 lg:gap-52">
                <h1>category</h1>
                <h1>Price</h1>
                <h1>stock</h1>
            </div>
        </nav>
        <div>
            {product.slice(0,6).map((item) => (
                <div key={item.id} className="flex border bg-white hover:bg-emerald-800 hover:text-white justify-evenly gap-5 lg:gap-14 lg:rounded-lg lg:w-full ">
                    <img className="h-7 w-11" src={item.thumbnail}></img>
                    <p>{item.category}</p>
                    <p>{item.price}</p>
                    <p>{item.availabilityStatus}</p>
                </div>
  ))}
        </div>


    </div>
</div>
        </>
    )
}