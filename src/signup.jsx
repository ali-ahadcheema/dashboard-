import app from "./fire";
import { getAuth,createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
const auth=getAuth(app);


export default function Sign(){
      const[sign,setsign]=useState('');
      const[pasword,setpas]=useState('');

      function handel(){
        createUserWithEmailAndPassword(auth,sign,pasword).then((userCredential)=>{
        const user=userCredential.user;
        console.log('user created',user.email);
      }).catch((error)=>{
        console.log(error.code, error.message);
  alert(error.message);
      });
      }
      return(
        <>
         <div className="w-full mt-12 justify-center">
                <div className="bg-white flex flex-col rounded-lg ml-4 justify-center w-80 h-52 md:ml-72">
                  <p className="ml-2">Email <input className=" border rounded ml-6.5 border-black w-56 h-8  focus:border-gray-400" type="text"  onChange={(e)=>setsign(e.target.value)}></input></p>
                  <p className="ml-2">Password <input className=" border rounded mt-2 border-black w-56 h-8" type="pasword"  onChange={(e)=>setpas(e.target.value)} ></input></p>
                 <div className="mt-5 ml-23">
                   <button className="bg-blue-500 text-white w-32 h-12  rounded hover:bg-blue-600" onClick={handel}>Log In</button>
                 </div>
                </div>
               </div>
        </>
      )
}




