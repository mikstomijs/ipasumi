import { Link } from 'react-router-dom'

function Property({ id, title, description, user_id, mainImage }) {
    return (
        <article>
            {mainImage
            ? <img src={mainImage} style={{height: "200px", width: "200px"}}/>
            : <p>Nav attēla</p>
            }
            <Link to={`/properties/${id}`}>{id} - {title} - {user_id}</Link>
        </article>
    )
}

export default Property