import React from 'react'
import { Button } from '../ui/button'

const ControlButton: React.FC<{
  children: React.ReactNode,
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined
}> = ({children, onClick}) => {
  return (
    <Button
      variant={'outline'}
      size={'icon'}
      onClick={onClick}
      className="!w-8 !h-8 rounded-full flex items-center justify-center bg-transparent !border-none hover:bg-gray-700"
      style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </Button>
  )
}

export default ControlButton