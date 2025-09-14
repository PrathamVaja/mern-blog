import React from 'react'
import { Button } from './components/ui/button'
import {  Route, Routes } from 'react-router-dom';
import { RouteAddCategory, RouteCategory, RouteCategoryDetail, RouteEditCategory, RouteIndex, RouteProfile, RouteSignIn, RouteSignUp } from './helpers/RouteName';
import Layout from './Layout/Layout';
import Index from './pages/Index';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import AddCategory from './pages/Categories/addCategory';
import EditCategory from './pages/Categories/EditCategory';
import CategoryDetail from './pages/Categories/CategoryDetail';

const App = () => {
  return (
    <>
        <Routes>
          <Route path={RouteIndex} element={<Layout />} >

            <Route index element={<Index/>} />
          <Route path={ RouteProfile } element={<Profile/>} />
          <Route path={ RouteAddCategory } element={<AddCategory/>} />
         <Route path={RouteCategoryDetail} element={<CategoryDetail/>} />
          <Route path={ RouteEditCategory() } element={<EditCategory/>} />
          
          </Route>

          <Route path={RouteSignIn} element={<SignIn />} />
          <Route path={RouteSignUp} element={<SignUp/>} />
        </Routes>
    </>
  );
}

export default App