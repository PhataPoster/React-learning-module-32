export default function FriendsCard({ friend }) {
    return(
        <div className="btn">
            <h2>name: {friend.name}</h2>
            <p>email: {friend.email}</p>
            <p>phone: {friend.phone}</p>
            <p>website: {friend.website}
            </p>
            <p>address: {friend.address.street}, {friend.address.suite}, {friend.address.city}, {friend.address.zipcode}</p>
        </div>
    )

}