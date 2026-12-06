import { useState } from 'react';
import './App.css';
import PropertyCard from './components/PropertyCard';
import { Link, Routes, Route } from 'react-router-dom';
import PropertyDetails from './pages/PropertyDetails';
import MyBookings from './pages/MyBookings';
import LandlordDashboard from './pages/LandlordDashboard';
import { getProperties } from './data/properties';
import AddProperty from './pages/AddProperty';
import LandlordRegistration from './pages/LandlordRegistration';
import AdminDashboard from './pages/AdminDashboard';

function HomePage() {
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [roomType, setRoomType] = useState(''); 
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const properties = getProperties();

  const filteredProperties = properties.filter((property) => {

  const matchesLocation =
    property.location.toLowerCase().includes(location.toLowerCase());

  const matchesMinPrice =
    minPrice === '' || property.price >= Number(minPrice);

  const matchesMaxPrice =
    maxPrice === '' || property.price <= Number(maxPrice);

  const matchesRoomType =
    roomType === '' || property.roomType.toLowerCase() === roomType.toLowerCase();

  return (
    matchesLocation &&
    matchesMinPrice &&
    matchesMaxPrice &&
    matchesRoomType
  );

});
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">House Hunt</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#properties">Browse Houses</a>
          <a href="#about">About</a>
          <Link to="/my-bookings">My Bookings</Link>
          <a href="#">Login</a>
        </div>

        <button className="signup-btn">Sign Up</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Find Your Perfect Student Home</h1>

        <p>
          Discover affordable and comfortable accommodation
          near your campus.
        </p>

        <button className="explore-btn">
          Explore Houses
        </button>
      </section>

      {/* Search Section */}
      <section className="search-section">

        <div className="search-container">

          <div className="search-field">
            <label>Location</label>
            <input
                type="text"
                placeholder="Enter estate or neighbourhood"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
          </div>

          <div className="search-field">
            <label>Minimum Price</label>
           <input
                type="number"
                placeholder="e.g. 3000"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
          </div>

          <div className="search-field">
            <label>Maximum Price</label>
            <input
              type="number"
              placeholder="e.g. 10000"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </div>

          <div className="search-field">
            <label>Room Type</label>
            <select
              value={roomType}
              onChange={(event) => setRoomType(event.target.value)}
            >
              <option value="">All room types</option>
              <option value="single">Single Room</option>
              <option value="bedsitter">Bedsitter</option>
              <option value="one-bedroom">One Bedroom</option>
              <option value="shared">Shared Room</option>
            </select>
          </div>

        <button
        className="search-btn"
        onClick={() => setSearchSubmitted(true)}
        >
        Search
        </button>

        </div>

      </section>

      {searchSubmitted && (
      <div>
        <h3>Your Search Preferences</h3>

        <p>Location: {location || 'Any location'}</p>
        <p>Minimum Price: {minPrice || 'No minimum'}</p>
        <p>Maximum Price: {maxPrice || 'No maximum'}</p>
        <p>Room Type: {roomType || 'All room types'}</p>
      </div>
    )}

    {/* Property Listings */}

      <section className="properties-section">

        <h2>Available Accommodation</h2>

        <p>Explore accommodation options near your campus.</p>
        {filteredProperties.length === 0 && (
          <p>No properties match your search. Try different filters.</p>
        )}
        <div className="properties-grid">

          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              title={property.title}
              location={property.location}
              price={property.price}
              roomType={property.roomType}
              availableRooms={property.availableRooms}
              image={property.image}
            />
          ))}
        </div>

      </section>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/properties/:id" element={<PropertyDetails />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/landlord-dashboard" element={<LandlordDashboard />} />
      <Route path="/add-property" element={<AddProperty />} /> 
      <Route
        path="/landlord-registration"
        element={<LandlordRegistration />}
      />  
      <Route path="/admin-dashboard" element={<AdminDashboard />} /> 
    </Routes>
  );
}
export default App;