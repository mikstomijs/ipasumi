import axios from '/src/config/axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '/src/context/AuthContext'

function Register() {
    const { login } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password_confirmation, setPasswordConfirmation] = useState('')
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()

    async function handleRegister(e) {
        e.preventDefault()
        setLoading(true)
        setErrors({})

        try {
            await axios.get('/sanctum/csrf-cookie')

            const response = await axios.post('/api/register', {name, email, password, password_confirmation })

            login(response.data)

            navigate('/properties')

        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors) 
                setLoading(false)
    }       else {
                setErrors({ general: ['Something went wrong'] })
                setLoading(false)
    } }
            finally {
        setLoading(false)

    }



    }

    return (
    <>
        <h1>Register</h1>
        <form onSubmit={handleRegister}>

            {errors.general && <p style={{ color: 'red' }}>{errors.general[0]}</p>}

            <input name="name" type="text" onChange={(e) => setName(e.target.value)} value={name} required />
            {errors.name && <p style={{ color: 'red' }}>{errors.name[0]}</p>}

            <input name="email" type="email" onChange={(e) => setEmail(e.target.value)} value={email} required />
            {errors.email && <p style={{ color: 'red' }}>{errors.email[0]}</p>}

            <input name="password" type="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
            {errors.password && errors.password.map((msg, i) => ( 
                <p key={i} style={{ color: 'red' }}>{msg}</p>
            ))}

            <input name="password_confirmation" type="password" onChange={(e) => setPasswordConfirmation(e.target.value)} value={password_confirmation} required />

            <button disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
        </form>
    </>
)
}

export default Register