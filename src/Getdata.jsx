import React, { useState } from 'react'

function Getdata() {
    const [data, setdata] = useState()
    async function some() {
        let a = await fetch('https://fakestoreapi.com/products/2')
        let b = await a.json()
        console.log(b)
        setdata(b)
    }

    return (
        <>
            <button onClick={some}>click here</button>
            {/* {
                data.map((val) => {
                    return (
                        <>
                            <div style={{ height: "300px", width: "300px", backgroundColor: "red" }}>{val.id}</div>
                        </>
                    )
                })
            } */}
            { data ? <p>{data.id}</p> : null}
        </>
    )
}

export default Getdata