
import React, {useState} from 'react'

const Calculator = () => {
    const [input, setInput] = useState ("")
     
        const handleClick = (value) => {
            setInput (input + value);
       };
       const erase = () => {
  setInput(input.slice(0, -1));
};

       const clear =() => {
        setInput ("");
       };
       const calculate = () => {
        try {
            setInput(eval(input));
        } catch{
           setinput ("Error");
        };
       };
  return (
  <div>
      <input className='input'
    type="text"
    value={input}
    readOnly
/>
<div> 
    <div className='clear'>
<button onClick={clear}>C</button> 
<button onClick={erase} className='erase'>⌫</button>
</div>

<button onClick={() => handleClick("7")}>7</button>
<button onClick={() => handleClick("8")}>8</button> 
<button onClick={() => handleClick("9")}>9</button> 
<button onClick={() => handleClick("/")}>/</button>
<br /> 
<button onClick={() => handleClick("4")}>4</button> 
<button onClick={() => handleClick("5")}>5</button> 
<button onClick={() => handleClick("6")}>6</button> 
<button onClick={() => handleClick("*")}>x</button> 
<br />
<button onClick={() => handleClick("1")}>1</button> 
<button onClick={() => handleClick("2")}>2</button> 
<button onClick={() => handleClick("3")}>3</button>
<button onClick={() => handleClick("-")}>-</button> 
<br /> 
<button onClick={() => handleClick("0")}>0</button> 
<button onClick={() => handleClick(".")}>.</button>

<button onClick={calculate}>=</button> 
<button onClick={() => handleClick("+")}>+</button> 
</div>
  </div>
  )
}

export default Calculator
