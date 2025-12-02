import React from 'react'
import Background from '../../Components/Background/Index'
import R1 from "../../assets/Reviews1.webp"
import ReviewsSecond from './ReviewsSecond'

const Reviews = () => {
  return (
   <>
   <Background img={R1} title='Reviews'/>
   <ReviewsSecond/>
   </>
  )
}

export default Reviews