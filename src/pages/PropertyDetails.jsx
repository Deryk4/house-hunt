import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProperties } from '../data/properties';

function PropertyDetails() {
  const { id } = useParams();

  const properties = getProperties();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [moveInDate, setMoveInDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState('');

  function handleBooking(event) {
  event.preventDefault();

  const bookingRequest = {
    id: Date.now(),
    propertyId: property.id,
    propertyTitle: property.title,
    studentName: studentName,
    phone: phone,
    moveInDate: moveInDate,
    message: message,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  const existingRequests = JSON.parse(
    localStorage.getItem('bookingRequests') || '[]'
  );

  existingRequests.push(bookingRequest);

  localStorage.setItem(
    'bookingRequests',
    JSON.stringify(existingRequests)
  );

  setRequestId(bookingRequest.id);
  setSubmitted(true);
}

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

        <p><strong>Name:</strong> {property.landlordName}</p>

        <p><strong>Phone:</strong> {property.landlordPhone}</p>

        <a
          href={`tel:${property.landlordPhone}`}
          className="contact-landlord-btn"
        >
          Contact Landlord
        </a>

      </div>

      <div className="booking-section">

        <h2>Request This Room</h2>

        {submitted ? (

          <div className="booking-success">
            <h3>Booking Request Submitted!</h3>

            <p>Thank you, {studentName}.</p>

            <hr />

            <h4>Booking Summary</h4>

            <p><strong>Property:</strong> {property.title}</p>

            <p><strong>Location:</strong> {property.location}</p>

            <p><strong>Monthly Rent:</strong> Ksh {property.price.toLocaleString()}</p>

            <p><strong>Phone:</strong> {phone}</p>

            <p><strong>Move-in Date:</strong> {moveInDate}</p>

            <p><strong>Message:</strong> {message || 'No additional message'}</p>

            <p><strong>Status:</strong> Pending</p>
          </div>

        ) : (

          <form onSubmit={handleBooking}>

            <label>Full Name</label>

            <input
              type="text"
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
              placeholder="Enter your full name"
              required
            />

            <label>Phone Number</label>

            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="e.g. 0712345678"
              required
            />

            <label>Preferred Move-in Date</label>

            <input
              type="date"
              value={moveInDate}
              onChange={(event) => setMoveInDate(event.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
            />

            <label>Message to Landlord</label>

            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell the landlord anything important..."
              rows="4"
            />

            <button type="submit">
              Submit Booking Request
            </button>

          </form>

        )}

      </div>

    </div>
  );
}

export default PropertyDetails;