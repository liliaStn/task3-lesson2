import './App.css'
import { useState } from 'react';


export function App() {
  const [isActive, setIsActive] = useState(false);
  
  const test = () => {
    return "some text";
  }
  const onClickHandler = () => {
    console.log('clicked 2')
    
  }
  const onClickHandler3 = (params) => {
    console.log(params)
    
  }

  return (
    <>
      <h1 className={isActive ? 'red' : null}>app component</h1>
      <p>{test()}</p>
      <button onClick={() => setIsActive(!isActive)}>change color</button>
      <button onClick={onClickHandler}>click me 2</button>
      <button onClick={() => onClickHandler3('clicked 3')}>click me 3</button>
      
    </>
  )
}


