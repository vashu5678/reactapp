import React from 'react'
import userinfo from './Userdata'
import { Link } from 'react-router-dom'
function User() {
  return (
    <div>
        {
            userinfo.map((val)=>{
                return(
                    <>
                     <h1><Link to={'/user/' + val.id}>{val.fname}</Link> </h1>
                    </>
                )
            })
        }
    </div>
  )
}

export default User