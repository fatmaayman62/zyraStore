import { Spinner } from '@/components/ui/spinner'
import React from 'react'

function Loading() {
  return (
    <div className='min-h-screen flex justify-center items-center'>
      <p className='flex items-center gap-2'>
      <Spinner /> Loading...
      </p>
    </div>
  )
}

export default Loading