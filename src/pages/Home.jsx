import React from 'react'
import Header from '../components/Header'
import FindBySpeciality from '../components/FindBySpeciality'
import TopDoctor from '../components/TopDoctor'
import CreateAccountBanner from '../components/CreateAccountBanner'

const Home = () => {
  return (
    <div>
      <Header/>
      <FindBySpeciality/>
      <TopDoctor/>
      <CreateAccountBanner/>
    </div>
  )
}

export default Home