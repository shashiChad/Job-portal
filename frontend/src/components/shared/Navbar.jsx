import { Popover, PopoverTrigger } from '@radix-ui/react-popover'
import React from 'react'
import { PopoverContent } from '../ui/popover'
import { Avatar, AvatarImage } from '@radix-ui/react-avatar'

const Navbar = () => {
  return (
    <div className='bg-white shadow'>
      <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>
       <div>
        <h1 className='text-2xl font-bold'>Job<span className='text-red-500'>Portal</span></h1>
        </div>
        <div>
        <ul className='flex font-medium items-center gap-8 text-gray-700'>
        <li>Home</li>
        <li>Jobs</li>
        <li>Browse</li>
      </ul>
      <Popover>
        <PopoverTrigger asChild>
        <Avatar>
          <AvatarImage src="" alt="@shadcn" />
        </Avatar>
        </PopoverTrigger>
          <PopoverContent>

          </PopoverContent>
      </Popover>
        </div>
       </div>
      </div>  
  )
}

export default Navbar
