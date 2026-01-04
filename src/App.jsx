import {Welcome} from "./Welcome"
import Button from "./Button"
import {Hello, HelloWithoutJSX} from "./Hello"
import {Card, CardWithoutJSX} from "./Card"
import './App.css'


function App() {

  return (
    <div>
      <Hello/>
      <HelloWithoutJSX/>
      <Welcome/>
      <Button/>
      <Card/>
      <CardWithoutJSX/>
    </div>
  )
}

export default App
