import { useState } from 'react' 


function PropertyForm({ initialData = {}, onSubmit, loading, errors = {}  }) {
    const [form, setForm] = useState({
        title: initialData.title || '',
        description: initialData.title || '',
        price: initialData.price || '',
        address: initialData.address || ''
    })

    const [images, setImages] = useState([])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value})
    }

    function handleChangeImage(e) {
        const upload = Array.from(e.target.files)

        setImages((prev) => [...prev, ...upload])
    }

    function handleSubmit(e) {
        e.preventDefault()


        const data = new FormData()

        Object.keys(form).forEach(key => {
            data.append(key, form[key])
        })


        images.forEach(image => {
            data.append('images[]', image)
        })


        onSubmit(data)
    }

    return (
        <form onSubmit={handleSubmit}>
            {errors.general && <p style={{ color: 'red' }}>{errors.general[0]}</p>}

            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
            {errors.title && <p style={{ color: 'red' }}>{errors.title[0]}</p>}

            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
            {errors.description && <p style={{ color: 'red' }}>{errors.description[0]}</p>}

            <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
            {errors.price && <p style={{ color: 'red' }}>{errors.price[0]}</p>}

            <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
            {errors.address && <p style={{ color: 'red' }}>{errors.address[0]}</p>}

            <input name="images" type="file" multiple accept="image/jpeg,image/png,image/jpg,image/webp" onChange={handleChangeImage} />

            <button disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        </form>
    )
}

export default PropertyForm