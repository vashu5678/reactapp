import React from 'react'
import Getdata from './Getdata'
import About from './About'
import Home from './Home'
import Error from './Error'
import { Routes,Route,Link} from 'react-router-dom'
import Navbar from './Navbar'
 import Personal from './Personal'
 import Professional from './Professional'
 import User from './User'
 import Showdata from './Showdata'
function App() {
  return (
    <>
  <Navbar/>

    <Routes>
      <Route  path='/' element= {<Home/>}></Route>
       <Route path='/about'  element={<About/>}>
          <Route path='per' element={<Personal/>}/>
          <Route path='pro' element={<Professional/>}/>
       </Route>
       <Route path='/user' element={<User/>}/>
       <Route path='/user/:id' element={<Showdata/>}/>
       <Route path='/*' element= {<Error/>}></Route>
    </Routes>
  



      {/* <Getdata/> */}
       
    </>
  )
}

export default App