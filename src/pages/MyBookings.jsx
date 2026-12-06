import { useState } from 'react';

function MyBookings() {
  const [bookings] = useState(() => {
    return JSON.parse(
      localStorage.getItem('bookingRequests') || '[]'
    );
  });

  return (
    <div className="my-bookings">

      <h1>My Booking Requests</h1>

      <p>Track the status of your accommodation requests.</p>

      {bookings.length === 0 ? (

        <div className="empty-bookings">
          <h3>No booking requests yet</h3>
          <p>Your submitted booking requests will appear here.</p>
        </div>

      ) : (

        <div className="booking-list">

          {bookings.map((booking) => (

            <div className="booking-card" key={booking.id}>

              <h3>{booking.propertyTitle}</h3>

              <p>
                <strong>Student:</strong> {booking.studentName}
              </p>

              <p>
                <strong>Phone:</strong> {booking.phone}
              </p>

              <p>
                <strong>Move-in Date:</strong> {booking.moveInDate}
              </p>

              <p>
                <strong>Message:</strong> {booking.message || 'No message'}
              </p>

              <p>
                <strong>Request Date:</strong>{' '}
                {new Date(booking.createdAt).toLocaleDateString()}
              </p>

              <span className={`booking-status ${booking.status.toLowerCase()}`}>
                {booking.status}
              </span>

              <p>
                <strong>Reference:</strong> HH-{booking.id}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyBookings;