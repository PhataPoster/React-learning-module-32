export default function UsersCard({ user }) {
    return(
        <div className="btn">
            <h2>name: {user.name}</h2>
            <p>email: {user.email}</p>
            <p>phone: {user.phone}</p>
            <p>website: {user.website}
            </p>
            <p>address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
        </div>
    )

}