import React from 'react'
type Props = {
    size: number
    direction?: 'right' | 'left' | 'down' | 'up',
    className?: string
}
function ArrowIcon({ size, direction, className }: Props) {
    const getRotation=()=>{
            switch (direction) {
      case 'up':
        return 0
      case 'right':
        return 90
      case 'down':
        return 180
      case 'left':
        return -90
      default:
        return 90
    }
    }
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"       style={{ transform: `rotate(${getRotation()}deg)`, transition: 'transform 0.2s ease' }}
 className={` stroke-white hover:stroke-accent ${className}`} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M12 5L6 11M12 5L18 11"  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default ArrowIcon