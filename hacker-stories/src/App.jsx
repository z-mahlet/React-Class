import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const title= 'React'

const welcome={
  greeting:'hey'
  ,title:'React'
}

const numbers= [1, 2, 3, 4, 5];
const exponentialNumbers = numbers.map(function(number) {
  return number * number;
});

console.log(exponentialNumbers);


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <h1> hello {title}</h1>

     <h1>{welcome.greeting} {welcome.title}</h1>

<h1>my hacker stories</h1>
      <Search/>
<hr/>

      <List/>     

    </>
  )
}

export default App
