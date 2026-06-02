import { useState, useEffect } from 'react'
import Property from '../Property'

function Properties() {
    const [properties, setProperties] = useState([])
    const [mainImages, setMainImages] = useState([])
    const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProperties() {
      const response = await fetch("http://localhost:8000/api/properties")
      const propertiesFromAPI = await response.json()
      setProperties(propertiesFromAPI)
      setLoading(false) 
    }

    async function fetchMainImages() {
      const response = await fetch('http://localhost:8000/api/properties/main_images')
      const mainImagesFromAPI = await response.json()
      setMainImages(mainImagesFromAPI)
    }
  fetchProperties()
  fetchMainImages()
  }, [])

  return (
    <>
    <h1>Properties</h1>
    {loading ? (
      <p>Lādējas...</p>
    ) : (
      properties.map((property) => {
      const mainImage = mainImages.find(img => img.property_id === property.id)
      return (
        <Property 
          key={property.id} 
          {...property} 
          mainImage={mainImage?.image_url || null}
        />
        )
      })
    )}
    </>
  )
}

export default Properties