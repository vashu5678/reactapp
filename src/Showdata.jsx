import React from 'react'
import userinfo from './Userdata'
import { useParams } from 'react-router-dom'
import Error from './Error'
function Showdata() {
   let data = useParams()
//    console.log(data)
let userdetails = userinfo.find((item)=>{
       return(
        item.id == data.id
       )
})
 if (!userdetails) {
    return <Error />;
  }
  return (
    <div>
        <h1>{userdetails.id}</h1>
        <h1>{userdetails.fname}</h1>
        <h1>{userdetails.lname}</h1>
    </div>
  )
}

export default Showdata