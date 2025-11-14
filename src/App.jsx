import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbhar from './Components/Navbhar'
import Fotter from './Components/Fotter'
import HomePage from './Pages/HomePage'
import Aboutus from './Pages/Aboutus'
import ShopPage from './Pages/ShopPage'
import Contactus from './Pages/Contactus'
import Orders from './Pages/Orders'
import MyProfile from './Pages/MyProfile'
import Dashboard from './Pages/Dashboard'
import ResetPassword from './Pages/ResetPassword'
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import Addresses from './Pages/Addresses'
import EditProfile from './Pages/EditProfile'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import Productdetails from './Pages/Productdetails'
import Payment from './Pages/Payment'
import Billingdetails from './Pages/Billingdetails'
import Feature from './Pages/Feature'
import NotFound from './Pages/NotFound'
import Thankyou from './Pages/Thankyou'
import AdminPage from './Pages/Admin/AdminPage'
import AdminMainCategoryCreate from './Pages/Admin/AdminCategory/AdminMainCategoryCreate'
import AdminMainCategoryPage from './Pages/Admin/AdminCategory/AdminMainCategoryPage'
import AdminMianCatergoryUpdate from './Pages/Admin/AdminCategory/AdminMianCatergoryUpdate'
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbhar></Navbhar>
        <Routes>
          <Route path='' element={<HomePage></HomePage>}></Route>
          <Route path='/aboutus' element={<Aboutus></Aboutus>}></Route>
          <Route path='/shoppage' element={<ShopPage></ShopPage>}></Route>
          <Route path='/contactus' element={<Contactus></Contactus>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/myprofile' element={<MyProfile></MyProfile>}></Route>
          <Route path='/orders' element={<Orders></Orders>}></Route>

          <Route path='/editprofile' element={<EditProfile></EditProfile>}></Route>
          <Route path='/address' element={<Addresses></Addresses>}></Route>
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/regisration' element={<Registration></Registration>}></Route>
          <Route path='/resetpassword' element={<ResetPassword></ResetPassword>}></Route>
           <Route path='/cart' element={<Cart></Cart>}></Route>
      <Route path='/wishlist' element={<Wishlist></Wishlist>}></Route>
         <Route path='/productlist' element={<Productdetails></Productdetails>}></Route>
         <Route path='/payment' element={<Payment></Payment>}></Route>
         <Route path='/billing' element={<Billingdetails></Billingdetails>}></Route>
          <Route path='/feature' element={<Feature></Feature>}></Route>
          <Route path='*' element={<NotFound></NotFound>}></Route>
          <Route path='/thankyou' element={<Thankyou></Thankyou>}></Route>

           <Route path='/admin' element={<AdminPage></AdminPage>}></Route>
           <Route path='/admin/maincategory' element={<AdminMainCategoryPage></AdminMainCategoryPage>}></Route>
        <Route path='/admin/maincategory/create' element={<AdminMainCategoryCreate></AdminMainCategoryCreate>}></Route>
         <Route path='/admin/maincategory/Edit/:id' element={<AdminMianCatergoryUpdate></AdminMianCatergoryUpdate>}></Route>
        </Routes>
        <Fotter></Fotter>
      </BrowserRouter>
    </>
  )
}

