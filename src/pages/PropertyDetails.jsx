import { useParams } from 'react-router-dom';

function PropertyDetails() {
  const { id } = useParams();

  const properties = [
    {
      id: 1,
      title: 'Modern Bedsitter',
      location: 'Milimani',
      price: 5000,
      roomType: 'Bedsitter',
      availableRooms: 3,
      image: '/images/bedsitter-exterior.webp',
      description: 'A comfortable and affordable bedsitter suitable for students.'
    },
    {
      id: 2,
      title: 'Affordable Single Room',
      location: 'Kanyakwar',
      price: 3500,
      roomType: 'Single Room',
      availableRooms: 5,
      image: '/images/student-bedroom.webp',
      description: 'An affordable single room with essential student amenities.'
    },
    {
      id: 3,
      title: 'Spacious One Bedroom',
      location: 'Kisumu CBD',
      price: 8500,
      roomType: 'One Bedroom',
      availableRooms: 2,
      image: '/images/apartment-exterior.webp',
      description: 'A spacious one-bedroom apartment with a comfortable living area.'
    }
  ];

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return <h1>Property not found</h1>;
  }

  return (
    <div className="property-details">

      <h1>{property.title}</h1>

      <img
        src={property.image}
        alt={property.title}
        className="details-image"
      />

      <p>Location: {property.location}</p>

      <h2>Ksh {property.price.toLocaleString()} / month</h2>

      <p>Room Type: {property.roomType}</p>

      <p>{property.availableRooms} rooms available</p>

      <p>{property.description}</p>

      <h3>Amenities</h3>

      <ul>
        <li>Water supply</li>
        <li>Electricity</li>
        <li>Secure compound</li>
        <li>Internet access</li>
      </ul>

      <div className="landlord-section">

        <h3>Landlord Information</h3>

        <p>
            <strong>Name:</strong> {property.landlordName}
        </p>

        <p>
            <strong>Phone:</strong> {property.landlordPhone}
        </p>

        <a
            href={`tel:${property.landlordPhone}`}
            className="contact-landlord-btn"
        >
            Contact Landlord
        </a>

        <button>Request Booking</button>

        </div>

    </div>
  );
}

export default PropertyDetails;