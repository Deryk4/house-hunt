import { useState } from 'react';
import { Link } from 'react-router-dom';

function LandlordDashboard() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(
      localStorage.getItem('bookingRequests') || '[]'
    );
  });

  function updateBookingStatus(id, newStatus) {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: newStatus }
        : booking
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      'bookingRequests',
      JSON.stringify(updatedBookings)
    );
  }

  const pendingCount = bookings.filter(
    (booking) => booking.status === 'Pending'
  ).length;

  const approvedCount = bookings.filter(
    (booking) => booking.status === 'Approved'
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => booking.status === 'Rejected'
  ).length;

  return (
    <div className="landlord-layout">

      <aside className="landlord-sidebar">

        <h2>House Hunt</h2>

        <p className="sidebar-label">LANDLORD MENU</p>

        <nav>
          <a href="#overview" className="active">Overview</a>
          <a href="#requests">Booking Requests</a>
          <a href="#properties">My Properties</a>
          <Link to="/add-property">Add Property</Link>
        </nav>

        <Link to="/" className="back-home">
          ← Back to Website
        </Link>

      </aside>

      <main className="landlord-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back, Landlord!</p>
          </div>

          <div className="landlord-avatar">L</div>
        </header>

        <section className="dashboard-stats" id="overview">

          <div className="stat-card">
            <h3>{bookings.length}</h3>
            <p>Total Requests</p>
          </div>

          <div className="stat-card">
            <h3>{pendingCount}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{approvedCount}</h3>
            <p>Approved</p>
          </div>

          <div className="stat-card">
            <h3>{rejectedCount}</h3>
            <p>Rejected</p>
          </div>

        </section>

        <section className="dashboard-requests" id="requests">

          <h2>Recent Booking Requests</h2>

          {bookings.length === 0 ? (

            <p>No booking requests received yet.</p>

          ) : (

            <div className="landlord-booking-list">

              {bookings.map((booking) => (

                <div className="landlord-booking-card" key={booking.id}>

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
                    <strong>Status:</strong> {booking.status}
                  </p>

                  {booking.status === 'Pending' && (

                    <div className="booking-actions">

                      <button
                        className="approve-btn"
                        onClick={() => updateBookingStatus(booking.id, 'Approved')}
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() => updateBookingStatus(booking.id, 'Rejected')}
                      >
                        Reject
                      </button>

                    </div>

                  )}

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default LandlordDashboard;