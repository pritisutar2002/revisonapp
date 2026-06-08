import React from 'react'
import Navbar from './Navbar'
import { Card } from 'antd'
import Cards from './Cards'

function Home() {
  return (
    <>
      <Navbar />
      <Card>
        <Cards />
      </Card>
    </>
  )
}

export default Home