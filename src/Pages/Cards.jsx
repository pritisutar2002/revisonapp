import React from 'react'
import {paintingdata} from './data'
import '../../public/Style/Cards.css'
import { useNavigate } from 'react-router-dom'
import Details from './Details'
import { Button } from 'antd'
function Cards() {
    const navigate = useNavigate();

    let showmore = (id) => {
        navigate(`/details/${id}`)
    }
  return (
    <div className='cards'>
        {
            paintingdata.map((item)=>{
                return (
                    <div className='card' key={item.id}>
                        <h3>{item.name}</h3>
                        <img src={item.image} alt={item.name} />
                        <Button type='primary' onClick={() =>showmore(item.id)}>View More</Button>
                    </div>
                )
            })
        }
    </div>
  )
}

export default Cards