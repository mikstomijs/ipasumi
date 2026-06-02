import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '/src/context/AuthContext'
import axios from '/src/config/axios'

function Navbar() {
    const { user, logout } = useAuth() 
    const navigate = useNavigate()

    async function handleLogout() {
        await axios.post('/api/logout')
        logout()
        navigate('/login')
    }

    return (
        <nav>
            <Link to="/properties">Visi īpašumi</Link>
            {user ? (
                <>
                    <Link to="/properties/create">Pievienot īpašumu</Link>
                    <span>{user.name}</span>
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )}
        </nav>
    )
}

export default Navbar