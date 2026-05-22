import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {

  const [userData, setuserData] = useState([])
  const [index, setindex] = useState(1)

  const getData = async () => {
    console.log("Data a gaya")
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
    setuserData(response.data);

  }
  useEffect(()=>{
    getData();
  },[index])

  let printUserData = <h3 className='text-gray-500 absolute top-1/2 left-1/2 text x-s -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return <Card elem={elem} idx={idx}/>
    })
  }


  return (
    <div className='bg-black  overflow-auto h-screen p-4 text-white'>
      <div className='flex h-[90%] ml-10 justify-start  flex-wrap gap-6'>
        {printUserData}
      </div>
      <div className='flex gap-6  justify-center p-4'>
        <button 
        style={{opacity: index == 1?0.5 :1}}
        onClick={() => {
          if(index>1){
            setindex(index - 1)
            setuserData([])
          }
        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer hover:bg-amber-200'>Previous</button>
        <h4 className='font-semibold'>Page {index}</h4>
        <button onClick={() => {
          setindex(index + 1)
          setuserData([])
        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer hover:bg-amber-200'>Next</button>
      </div>
    </div>
  )
}

export default App