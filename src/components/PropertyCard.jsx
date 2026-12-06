import { Link } from 'react-router-dom';

function PropertyCard(props) {
  return (
    <div className="property-card">

      <div className="property-image">
        <img src={props.image} alt={props.title} />
      </div>

      <div className="property-info">

        <h3>{props.title}</h3>

        <p>{props.location}</p>

        <h4>Ksh {props.price.toLocaleString()} / month</h4>

        <p>{props.roomType}</p>

        <p>{props.availableRooms} rooms available</p>

        <Link
          to={`/properties/${props.id}`}
          className="view-details-btn"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default PropertyCard;