import UserForm from "../components/UserForm";
import useUsers from "../hooks/useUsers";

export default function Users() {
    const { addUser, removeUser } = useUsers()
    return (
        <div>
            <h1>User Management</h1>
            <UserForm onSubmit={addUser} />
        </div>
    )
}