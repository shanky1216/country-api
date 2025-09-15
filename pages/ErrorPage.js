import React from 'react'
import { useRouteError } from 'react-router-dom'

const ErrorPage = () => {
    const error = useRouteError();
  return (
    <>
    <h1 className='text-2xl font-bold'>{error.data}</h1>
    <p>{error.status}</p>
    </>
  )
}

export default ErrorPage