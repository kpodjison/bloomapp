'use client'
import UserCard from '@/components/UserCard';
import React, { useState } from 'react'

const page = () => {
  const [users, setUsers] = useState([]);
  return (
    <div className='container mx-auto py-5 flex justify-center sm:flex-none'>

    <div className='grid grid-cols-1 sm:grid-cols-5 gap-6 px-6'>
      <UserCard />
      <UserCard />
      <UserCard />
      <UserCard />
      <UserCard />
    </div>
    </div>
  )
}

export default page