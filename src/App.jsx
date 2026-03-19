
import { Suspense } from 'react'
import './App.css'
import Bottles from './component/Bottles/Bottles'

const bottlePromise = fetch('./bottle.json').then(res => res.json());

function App() {


  return (
    <>
      <h1>Awesome bottle</h1>
      <Suspense fallback={<h3>bottles are coming</h3>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
