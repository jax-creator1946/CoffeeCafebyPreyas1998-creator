import React from 'react'
import ReviewCard from '../ReviewCard/ReviewCard'
import back from '../../assets/images/coffee.jpg';

const Reviews = () => {
  return (
    <div className='h-140 bg-zinc-200 ' style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,.5)),url(${back})`,backgroundRepeat:'no-repeat' ,backgroundSize:'cover' }}
>
      
<ReviewCard/>


    </div>
  )
}

export default Reviews
