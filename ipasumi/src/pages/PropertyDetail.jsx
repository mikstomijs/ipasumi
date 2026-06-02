import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PropertyImages from '/src/pages/PropertyImages.jsx'
import { useAuth } from '../context/AuthContext'

function PropertyDetail() {
    const navigate = useNavigate()
    const { id } = useParams()
    const { user } = useAuth()
    const [property, setProperty] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchProperty() {
            const response = await fetch('http://localhost:8000/api/properties/' + id)
            const propertyFromAPI = await response.json()
            setProperty(propertyFromAPI)
            setLoading(false)
        }
        fetchProperty()
    }, [id])

    const isOwner = user && property.user_id === user.id

    return (
        <div>
            {loading ? (
                <p>Lādējas...</p>
            ) : (
                <>
                    <h1>{property.title}</h1>
                    <p>{property.description}</p>
                    <p>{property.address}</p>
                    <p>{property.price}</p>

                    {isOwner && (
                        <button onClick={() => navigate(`/properties/${id}/edit`)}>
                            Edit Property
                        </button>
                    )}

                    <PropertyImages id={id} />
                </>
            )}
        </div>
    )
}

export default PropertyDetail