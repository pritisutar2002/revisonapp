import React from 'react'
import '../../public/Style/Navstyle.css'

function Navbar() {
    var navdata = ["Home", "Nature", "Cartoon", "Pencil sketch",  "Pixel art", "Watercolor", "Realistic"];
    return (
        <nav>
            <div className='logo'>My Art Gallery</div>
            <ul>
                {
                    navdata.map((item)=>{
                        return <li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>
                    })
                }
            </ul>
        </nav>
    )
}

export default Navbar