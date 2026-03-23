import { use } from "react"
import UsersCard from "./UsersCard"

export default function Users({fetchUsers}){
    const users = use(fetchUsers)
    return(
       <>
        <h1>Users : {users.length}</h1>
        <div className="card">
            
            {users.map(user=> <UsersCard key={user.id} user={user}></UsersCard>)}
        </div>
       </>
    )
}
