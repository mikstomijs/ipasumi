import axios from '/src/config/axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '/src/context/AuthContext'

function Login() {
    const { login } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})  // ← object not null
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        setLoading(true)
        setErrors({})  // ← clear on resubmit

        try {
            await axios.get('/sanctum/csrf-cookie')

            const response = await axios.post('/api/login', { email, password })

            login(response.data)

            navigate('/properties')
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors)
            } else if (err.response?.status === 401) {
                setErrors({ general: [err.response.data.message] })
            } else {
                setErrors({ general: ['Something went wrong'] })
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>

                {errors.general && <p style={{ color: 'red' }}>{errors.general[0]}</p>}

                <input name="email" type="email" onChange={(e) => setEmail(e.target.value)} value={email} required />
                {errors.email && errors.email.map((msg, i) => (
                    <p key={i} style={{ color: 'red' }}>{msg}</p>
                ))}

                <input name="password" type="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
                {errors.password && errors.password.map((msg, i) => (
                    <p key={i} style={{ color: 'red' }}>{msg}</p>
                ))}

                <button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
            </form>
        </>
    )
}

export default Login