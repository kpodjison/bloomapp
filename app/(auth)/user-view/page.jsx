import UserCardDetailed from '@/components/UserCardDetailed'
import React from 'react'

const page = () => {
  return (
    <div className='flex flex-col  items-center  py-10 px-5'>
       <a className='bg-blue-500 text-white rounded p-2 mb-2' href='/dashboard'>Back To Dashboard</a>
      <UserCardDetailed />
    </div>
  )
}

export default page