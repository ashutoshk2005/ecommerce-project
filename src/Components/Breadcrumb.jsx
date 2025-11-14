import React from 'react'

export default function Breadcrumb({title}) {
  return (
    <>    
   <div className="py-4 border-bottom">
    <div className="container">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb mb-0"> 
          <li className="breadcrumb-item"><a href="javascript:;">Home</a> /</li>
          <li className="breadcrumb-item"><a href="javascript:;">{title}</a> </li>
          {/* <li className="breadcrumb-item active" aria-current="page">About Us</li> */}
        </ol>
      </nav>
    </div>
   </div>
   
    </>
  )
}
