import axios from '/src/config/axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropertyForm from '/src/components/PropertyForm'

function PropertyCreate() {
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const navigate = useNavigate()

    async function handleSubmit(formData) {
        setLoading(true)
        setErrors({})
        try {
            await axios.post('/api/properties', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',   
                },
            })
            navigate('/properties')
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors)
            } else {
                setErrors({ general: ['Something went wrong'] })
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <h1>Add Property</h1>
            <PropertyForm onSubmit={handleSubmit} loading={loading} errors={errors} />
        </>
    )
}

export default PropertyCreate