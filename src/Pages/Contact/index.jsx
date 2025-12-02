import React from 'react'
import Background from '../../Components/Background/Index'
import C1 from "../../assets/Contact1.webp"
import HomeSix from '../../Components/HomeSix'
import ContactFour from './ContactFour'

const Contact = () => {
  return (
    <>
    <Background img={C1} title='Contact'/>
     <HomeSix/>
     <ContactFour/>

    </>
  )
}

export default Contact