import React from 'react'
import WindowControls from './WindowControls'
import { Menu } from './Menu'

const Header = () => {
  return (
    <div className="w-full flex justify-between items-center bg-gray-900 text-white">
      <Menu />
      {/* Application Title */}
      <div className='flex-1 draggableflex items-center justify-center'>
        <div className="text-sm px-2 w-full flex justify-center items-center">
          <h1>Mon App</h1>
        </div>
      </div>
      <div className="flex gap-2 no-drag">
          <WindowControls />
      </div>
    </div>
  )
}

export default Header