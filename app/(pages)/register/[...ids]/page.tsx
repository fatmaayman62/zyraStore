import React from 'react'

async function Data({params}:{params:{ids:string[]}}) {
    const {ids}=await params;
    console.log(ids)
  return (
    <div>Data</div>
  )
}

export default Data