import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";



const query= gql`
  query GetTodos{
    getTodos {
      title
      id
      user {
        id
        name
      }
    }
  }
`

function App() {
  const {data,loading}=useQuery(query);

  if(loading){
    return <h1>Loading....</h1>
  }

  return (
    <div>
      <table>
        <tbody>
          {
          data.getTodos.map(todo=>
            <tr key={todo.id}>
              <td>{todo.title}</td>
              <td>{todo.user?.name}</td>
            </tr>
            )
          }
        </tbody>
      </table>
      {/* {JSON.stringify(data)} */}
    </div>
  )
}

export default App
