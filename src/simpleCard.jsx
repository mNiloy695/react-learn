import React from 'react'
import {Heart,Share2,ChevronDown,EllipsisVertical} from 'lucide-react'
const SimpleCard = () => {
  return (
    <div className='simple-card'>
      <div className='top'>
        <div className='topper'>
        <img src="./src/assets/image.png" alt="" className="logo" />
        <div className='card-title'>
             <h4>Shrimp and Chorizo Paella</h4>
             <span>September 14, 2016</span>
        </div>
        </div>
        <div>
            <EllipsisVertical />
        </div>
 </div>
        <div className="content">
            <img src="./src/assets/man.png" alt="" />
            <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Non doloremque delectus reiciendis molestias quisquam expedita sapiente sed asperiores veritatis eveniet?</p>
        </div>
        <div className="bottom">
            <div className="react">
                <Heart />
                <Share2 />
            </div>
            <div>
                <ChevronDown />
            </div>
        </div>
     
    </div>
  )
}

export default SimpleCard
