import React from 'react'
import Header from '../component/Header'
import { Outlet } from 'react-router-dom'
import SearchBar from '../component/SearchBar'

const RootLayout = () => {
  return (
    <>
    <Header/>
    <SearchBar/>
    <Outlet/>
    </>
  )
}

export default RootLayout