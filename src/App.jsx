// import Counter from './Counte'
import './App.css'
import Batsman from './batsmans'
import Counter from './Counte'

function App() {
  function handelClick (){git init
    alert('i am click')
  }
  const handelAdd5 = (num)=>{
    const newNumber = num + 5
    alert(newNumber)
  }
  const handelClick3 =()=>alert('i am click number 3')
  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handelClick}>Click Me</button>
      <button onClick={function handelClick2(){
        alert('i am click button number 2')
      }}>Click Me2</button>
      <button onClick={handelClick3}>click button 3</button>
      <button onClick={()=> alert('ami button number 4') }>button number 4</button>

      <button onClick={()=> handelAdd5(10)}>click add 5</button>
      
      
    </>
  )
}

export default App
