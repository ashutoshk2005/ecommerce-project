import React from 'react'

export default function Siderbar() {
  return (
  <>
<div className="list-group">
  <a href='/admin' className="list-group-item bg-dark list-group-item-action text-light"><i className="bi bi-list fs-5"></i><span className='float-end'> Home</span></a>
  <a href="/admin/maincategory" className="list-group-item list-group-item-action bg-dark  text-light"><i className="bi bi-bag fs-5"></i><span className='float-end'>Main Category</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Sub Category</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Brand</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Product</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Feature</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-envelope-paper fs-5"></i><span className='float-end'>Newsletters</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Contacts</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-cart fs-5"></i><span className='float-end'>Checkout</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-house fs-5"></i><span className='float-end'>Contacts</span></a>
  <a href="#" className="list-group-item list-group-item-action bg-dark text-light"><i className="bi bi-person fs-5"></i><span className='float-end'>Setting</span></a>
  
</div>
  </>
  )
}
