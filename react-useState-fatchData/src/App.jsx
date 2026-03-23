import { Suspense } from 'react'
import './App.css'
import Batsman from './batsman'
import Button from './batton'
import Count from './count'
import Users from './Users'
import Friends from './friends'

const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').
then(res=> res.json())

const fetchFriends =async ()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

function App() {
  
  const friendsPromise = fetchFriends()
 
  return (
    <>
      <h1>React useState and Fetch Data</h1>

      <Suspense fallback={<h2>Loading...</h2>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>

      <Suspense fallback={<h2>Loading...</h2>}>
        <Users fetchUsers = {fetchUsers}></Users>
      </Suspense>
      <Count></Count>
      <Batsman></Batsman>
      <Button></Button>

    </>
  )
}

export default App
