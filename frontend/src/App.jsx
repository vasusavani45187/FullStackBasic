import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

/* 
Axios npm = { https://www.npmjs.com/package/axios }
Alternate to fetch or get for using apis.

CORS = Cross origin.

We are using vite server proxy here. If we create the app using create react app, use that method.
*/

function App() {
  const [jokes, setJokes] = useState([])

  useEffect (() => { 
    axios.get('/api/jokes')
    .then((response) => { //we don't have to use json.parse, all of it is handled by axios.
      setJokes(response.data)
    }
    )
    .catch((error) => {
      console.log(error)
    }
    )
  }, [])

  return (
    <>
      <h1>Chai and Full stack</h1>
      <p>JOKES: {jokes.length}</p>

      {
        jokes.map((joke, index) => (
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
