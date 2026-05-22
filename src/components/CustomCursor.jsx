import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default'); // 'default', 'hover', 'lens'

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target;
      if (target.dataset?.cursor) {
        setCursorType(target.dataset.cursor);
      } else if (target.closest('[data-cursor]')) {
        setCursorType(target.closest('[data-cursor]').dataset.cursor);
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className={`custom-cursor custom-cursor--${cursorType}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`
      }}
    >
      {cursorType === 'lens' && (
        <div className="cursor-lens-inner">Explore</div>
      )}
    </div>
  );
};

export default CustomCursor;
