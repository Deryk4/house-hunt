import { useState } from 'react';
import './App.css';
import PropertyCard from './components/PropertyCard';
import { Routes, Route } from 'react-router-dom';
import PropertyDetails from './pages/PropertyDetails';

function HomePage() {
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [roomType, setRoomType] = useState(''); 
  const [searchSubmitted, setSearchSubmitted] = useState(false);


  const properties = [
  {
    id: 1,
    title: 'Modern Bedsitter',
    location: 'Milimani',
    price: 5000,
    roomType: 'Bedsitter',
    availableRooms: 3,
    image: '/images/bedsitter-exterior.webp'
  },
  {
    id: 2,
    title: 'Affordable Single Room',
    location: 'Kanyakwar',
    price: 3500,
    roomType: 'Single Room',
    availableRooms: 5,
    image: '/images/student-bedroom.webp'
  },
  {
    id: 3,
    title: 'Spacious One Bedroom',
    location: 'Kisumu CBD',
    price: 8500,
    roomType: 'One Bedroom',
    availableRooms: 2,
    image: '/images/apartment-exterior.webp'
  }
];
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
          <a href="#">Home</a>
          <a href="#">Browse Houses</a>
          <a href="#">About</a>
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
    </Routes>
  );
}

export default App;