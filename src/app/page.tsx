'use client';
import React, { ChangeEvent, useRef, useState } from 'react';

interface GridWindow {
  width: number;
  height: number;
}

const DEBOUNCE_DELAY = 100;

export default function Home() {
  // State for color and grid size
  const [color, setColor] = useState('#ffffff');
  const [gridSize, setGridSize] = useState(16);
  const [gridWindow, setGridWindow] = useState<GridWindow>({width: 512, height: 512});

  // Reset grid function
  const handleReset = () => {
    const gridElements = document.querySelectorAll('.grid div');
    gridElements.forEach((element: Element) => {
      element.setAttribute('style', 'background-color: transparent;')
    })
  }

  // Handle color picker change
  const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
    setColor(event.target.value);
  };

  // Debounce grid size input
  const gridRef = useRef<NodeJS.Timeout | null>(null);
  const handleGridSizeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if(gridRef.current) {
      clearTimeout(gridRef.current);
    }

    gridRef.current = setTimeout(() => {
      const numericValue = parseInt(value) || 16;
      setGridSize(numericValue);
    }, DEBOUNCE_DELAY);
  }

  // Handle Grid Window Change
  const gridWindowRef = useRef<NodeJS.Timeout | null>(null);
  const handleGridWindowChange = (event: ChangeEvent<HTMLInputElement>, dimension: 'width' | 'height') => {
    const value = event.target.value;
    if(gridWindowRef.current) {
      clearTimeout(gridWindowRef.current);
    }

    gridWindowRef.current = setTimeout(() => {
      const numericValue = parseInt(value) || 512;
      setGridWindow((prev) => ({
        ...prev,
        [dimension]: numericValue
      }))
    }, DEBOUNCE_DELAY);
  }

  // Children Style
  const buttonUpDownStyle = 'text-md border-white border px-2 cursor-pointer '
  const inputWidthHeightStyle = 'w-[60px] text-lg px-2 text-center cursor-pointer focus:border-0 border-white border'

  return (
    <div className='flex flex-col items-center justify-center py-5 gap-5'>
      
      <div>
        <h3 className='flex flex-1 justify-center items-center text-2xl font-bold '>Welcome to the Pixel Art Maker!</h3>
        <h3 className='flex flex-1 justify-center items-center text-md font-bold text-red-800'>* Don't go up over 60 grid size</h3>
      </div>
      <div className='flex flex-row items-center justify-center gap-5'>
        {/* Reset Button */}
        <button className='border border-white p-2 cursor-pointer' onClick={handleReset}>Reset</button>
        
        {/* Color Picker Input */}
        <input type="color" name="colorPicker" id="colorPicker" value={color} className='cursor-pointer' onChange={handleColorChange}/>

        {/* Grid Size Input with Up/Down Buttons */}
        <div className='flex flex-row border-2 border-white'>
          <input type="text" value={gridSize} onChange={handleGridSizeChange} className='px-2 text-2xl cursor-pointer focus:border-0 focus:bg-transparent bg-transparent w-[100px] outline-none focus:outline-none'/>
          <div className='flex flex-col border-white border justify-center'>
            <button 
            className={buttonUpDownStyle} 
            onClick={() => {
              handleReset();
              setGridSize(gridSize + 1)
            }}>^</button>
            <button className={buttonUpDownStyle} onClick={() => {
              handleReset();
              setGridSize(gridSize - 1)
            }}>v</button>
          </div>
        
        </div>

        {/* Grid Size Window */}
        <div className='flex flex-row gap-2'>
          <input type="text" value={gridWindow.width} onChange={(e) => handleGridWindowChange(e, 'width')} className={inputWidthHeightStyle}/>
          <p>width x </p>
          <input type="text" value={gridWindow.height} onChange={(e) => handleGridWindowChange(e, 'height')} className={inputWidthHeightStyle}/>
          <p>height</p>
        </div>
      </div>

      
      {/* Grid Container */}
      <div
      className='grid border border-white'
      style={{
        gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`, 
        gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
        width: gridWindow.width + 'px',
        height: gridWindow.height + 'px',
      }}
      onMouseDown={(e) => e.preventDefault()}
      >
        {Array.from({length: gridSize * gridSize}, (item, index) => (
          <div 
          key={index} 
          className='border border-white cursor-pointer'
          onMouseEnter={(event) => {

            // Only color if left mouse button is pressed
            if(event.buttons == 1) {
              const target = event.target as HTMLDivElement;
              target.style.backgroundColor = color;
            }
          }}
          />
        ))}
      </div>
    </div>
  );

}
