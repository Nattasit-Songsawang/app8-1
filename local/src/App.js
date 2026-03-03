import React from 'react'
import RestBasic from './rest-basic'
import FormGet from './form-get'
import FormPost from './form-post'

export default function App() {
  return (
    <>
      <RestBasic/>
      <hr/>
      <FormGet/>
      <hr/>
      <FormPost/>
    </>
  )
}