import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function PropertyImages() {
    const style = {
        height: "250px",
        width: "250px"
    }
    const { id } = useParams()                
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchImages() {
            const response = await fetch('http://localhost:8000/api/properties/' + id + '/images')
            const imageURLs = await response.json()
            setImages(imageURLs)
            setLoading(false)
        }
        fetchImages()   
    }, [id])

    return (
        <div>
            {loading ? (
                <p>Lādējas...</p>
            ) : (
                <>
                    {images.map(image => (
                        <img key={image.id} src={image.image_url} alt="Property" style={style} />
                    ))}
                </>
            )}
        </div>
    )
}

export default PropertyImages