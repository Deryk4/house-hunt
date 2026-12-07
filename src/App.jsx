import { useEffect, useState } from 'react';
import './App.css';
import PropertyCard from './components/PropertyCard';
import { Link, Routes, Route } from 'react-router-dom';
import PropertyDetails from './pages/PropertyDetails';
import MyBookings from './pages/MyBookings';
import LandlordDashboard from './pages/LandlordDashboard';
import { getApprovedProperties } from './data/properties';
import AddProperty from './pages/AddProperty';
import LandlordRegistration from './pages/LandlordRegistration';
import { getPropertyImages } from './data/imageStorage';
import AdminDashboard from './pages/AdminDashboard';

function HomePage() {
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [roomType, setRoomType] = useState(''); 
  const [searchSubmitted, setSearchSubmitted] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const [properties, setProperties] = useState([]);
  useEffect(() => {
  let active = true;
  const imageUrls = [];

  async function loadProperties() {
    const approvedProperties = getApprovedProperties();

    const propertiesWithImages = await Promise.all(
      approvedProperties.map(async (property) => {
        const images = await getPropertyImages(property.id);

        const imagePaths = images.map((file) => {
          const imageUrl = URL.createObjectURL(file);
          imageUrls.push(imageUrl);
          return imageUrl;
        });

        return {
          ...property,
          image: imagePaths[0] || null,
          images: imagePaths,
        };
      })
    );

    if (active) {
      setProperties(propertiesWithImages);
    }
  }

  loadProperties();

  return () => {
    active = false;
    imageUrls.forEach((url) => URL.revokeObjectURL(url));
  };
}, []);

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
        {/* SEARCH TRIGGER */}
<div className="search-trigger-container">
  <button
    className="search-trigger"
    onClick={() => setShowSearch(true)}
  >
    <span>⌕</span>
    Search Rooms
  </button>
</div>

{/* SEARCH MODAL */}
{showSearch && (
    <div
      className="search-overlay"
      onClick={() => setShowSearch(false)}
    >
      <div
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-modal-header">
          <div>
            <span className="search-eyebrow">FIND YOUR SPACE</span>
            <h2>Find your next home.</h2>
            <p>Choose your preferences to discover available rooms.</p>
          </div>

          <button
            className="search-close"
            onClick={() => setShowSearch(false)}
          >
            ×
          </button>
        </div>

        <div className="search-fields">

          <div className="search-field">
            <label>LOCATION / ESTATE</label>
            <input
              type="text"
              placeholder="e.g. Kisumu, Milimani..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label>ROOM TYPE</label>
            <input
              type="text"
              placeholder="e.g. Bedsitter, Single..."
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            />
          </div>

          <div className="search-price-fields">
            <div className="search-field">
              <label>MINIMUM PRICE (KSH)</label>
              <input
                type="number"
                placeholder="Minimum"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>MAXIMUM PRICE (KSH)</label>
              <input
                type="number"
                placeholder="Maximum"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

        </div>

        <div className="search-modal-actions">
          <button
            className="search-reset"
            onClick={() => {
              setLocation("");
              setRoomType("");
              setMinPrice("");
              setMaxPrice("");
            }}
          >
            Clear filters
          </button>

          <button
            className="search-submit"
            onClick={() => setShowSearch(false)}
          >
            Search Rooms →
          </button>
        </div>
      </div>
    </div>
  )}
        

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