import { use } from "react"
import FriendsCard from "./friendsCard"

export default function Friends({ friendsPromise }) {
    const friends = use(friendsPromise)
    return(
       <>
        <h1>Friends : {friends.length}</h1>
        <div className="card">
            
            {friends.map(friend=> <FriendsCard key={friend.id} friend={friend}></FriendsCard>)}
        </div>
       </>
    )
}
