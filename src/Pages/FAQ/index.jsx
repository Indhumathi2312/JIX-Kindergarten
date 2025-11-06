import React from 'react'
import Background from '../../Components/Background/Index'
import F1 from "../../assets/FAQ1.jpg"
import FAQSecond from './FAQSecond'

const FAQ = () => {
  return (
    <>
    <Background img={F1} title='FAQ'/>
    <FAQSecond/>
    </>
  )
}

export default FAQ