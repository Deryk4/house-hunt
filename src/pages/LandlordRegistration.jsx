import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  savePropertyImages,
  getPropertyImages
} from '../data/imageStorage';

function LandlordRegistration() {
  const navigate = useNavigate();

  const [landlord, setLandlord] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  const [property, setProperty] = useState({
    title: '',
    location: '',
    price: '',
    roomType: '',
    availableRooms: '',
    description: ''
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview));
    };
  }, [previews]);

  function handleLandlordChange(e) {
    const { name, value } = e.target;

    setLandlord((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handlePropertyChange(e) {
    const { name, value } = e.target;

    setProperty((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleImageChange(e) {
    const selectedImages = Array.from(e.target.files || []);

    if (!selectedImages.length) return;

    const validTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    const invalidImages = selectedImages.filter(
      (file) => !validTypes.includes(file.type)
    );

    if (invalidImages.length) {
      setError('Only JPG, PNG and WebP photographs are allowed.');
      e.target.value = '';
      return;
    }

    const oversizedImages = selectedImages.filter(
      (file) => file.size > 5 * 1024 * 1024
    );

    if (oversizedImages.length) {
      setError('Each photograph must be 5MB or smaller.');
      e.target.value = '';
      return;
    }

    const combinedImages = [...images, ...selectedImages];

    if (combinedImages.length > 5) {
      setError('You can upload a maximum of 5 photographs.');
      e.target.value = '';
      return;
    }

    const newPreviews = selectedImages.map((file) =>
      URL.createObjectURL(file)
    );

    setImages(combinedImages);
    setPreviews((previous) => [...previous, ...newPreviews]);

    setError('');
    e.target.value = '';
  }

  function removeImage(index) {
    URL.revokeObjectURL(previews[index]);

    setImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index)
    );

    setPreviews((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    setError('');

    if (!landlord.fullName.trim() ||
        !landlord.email.trim() ||
        !landlord.phone.trim()) {
      setError('Please complete all landlord details.');
      return;
    }

    if (!property.title.trim() ||
        !property.location.trim() ||
        !property.description.trim() ||
        !property.roomType) {
      setError('Please complete all property details.');
      return;
    }

    if (Number(property.price) <= 0) {
      setError('Please enter a valid monthly rental price.');
      return;
    }

    if (!Number.isInteger(Number(property.availableRooms)) ||
        Number(property.availableRooms) < 1) {
      setError('Available rooms must be at least 1.');
      return;
    }

    if (images.length === 0) {
      setError('Please upload at least one property photograph.');
      return;
    }

    setIsSubmitting(true);

    const submission = {
      id: Date.now(),

      landlord: {
        fullName: landlord.fullName.trim(),
        email: landlord.email.trim().toLowerCase(),
        phone: landlord.phone.trim()
      },

      property: {
        ...property,
        title: property.title.trim(),
        location: property.location.trim(),
        description: property.description.trim(),
        price: Number(property.price),
        availableRooms: Number(property.availableRooms)
      },

      imageNames: images.map((image) => image.name),

      landlordStatus: 'Pending Verification',
      propertyStatus: 'Pending Verification',

      submittedAt: new Date().toISOString()
    };

    try {
      // Step 1: Save photographs to IndexedDB.
      await savePropertyImages(submission.id, images);

      // Step 2: Confirm that the photographs were saved.
      const savedImages = await getPropertyImages(submission.id);

      if (!savedImages || savedImages.length !== images.length) {
        throw new Error('Photograph storage verification failed.');
      }

      // Step 3: Save property information.
      const existingSubmissions = JSON.parse(
        localStorage.getItem('landlordSubmissions') || '[]'
      );

      existingSubmissions.push(submission);

      localStorage.setItem(
        'landlordSubmissions',
        JSON.stringify(existingSubmissions)
      );

      alert(
        'Your registration has been submitted successfully! ' +
        'Your landlord details and property are awaiting admin verification.'
      );

      navigate('/');

    } catch (error) {
      console.error('Landlord registration error:', error);

      setError(
        'We could not save your registration. Please try again. ' +
        'Your information has not been submitted successfully.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="registration-page">

      <div className="registration-header">
        <p className="landlord-eyebrow">YOUR PROPERTY. THE RIGHT AUDIENCE.</p>

        <h1>Good Tenants Start Here.</h1>

        <p className="landlord-intro">
          Put your property in front of students actively searching for a place
          to call home. Join the House Hunt landlord network and connect with
          your next tenants.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">

        <section className="registration-section">

          <h2>Landlord Information</h2>

          <p>
            Tell us who owns or manages this property.
          </p>

          <label htmlFor="fullName">Full Name</label>

          <input
            id="fullName"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={landlord.fullName}
            onChange={handleLandlordChange}
            autoComplete="name"
            required
          />

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={landlord.email}
            onChange={handleLandlordChange}
            autoComplete="email"
            required
          />

          <label htmlFor="phone">Phone Number</label>

          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="e.g. 0712345678"
            value={landlord.phone}
            onChange={handleLandlordChange}
            autoComplete="tel"
            required
          />

        </section>

        <section className="registration-section">

          <h2>First Property Details</h2>

          <p>
            Provide accurate information about the accommodation.
          </p>

          <label htmlFor="title">Property Name</label>

          <input
            id="title"
            type="text"
            name="title"
            placeholder="e.g. Sunrise Apartments"
            value={property.title}
            onChange={handlePropertyChange}
            required
          />

          <label htmlFor="location">Property Location</label>

          <input
            id="location"
            type="text"
            name="location"
            placeholder="e.g. Milimani, Kisumu"
            value={property.location}
            onChange={handlePropertyChange}
            required
          />

          <label htmlFor="price">Monthly Rent (KSh)</label>

          <input
            id="price"
            type="number"
            name="price"
            placeholder="Enter monthly rent"
            min="1"
            value={property.price}
            onChange={handlePropertyChange}
            required
          />

          <label htmlFor="roomType">Accommodation Type</label>

          <select
            id="roomType"
            name="roomType"
            value={property.roomType}
            onChange={handlePropertyChange}
            required
          >
            <option value="">Select accommodation type</option>
            <option value="Bedsitter">Bedsitter</option>
            <option value="Single Room">Single Room</option>
            <option value="One Bedroom">One Bedroom</option>
            <option value="Two Bedroom">Two Bedroom</option>
            <option value="Shared Room">Shared Room</option>
          </select>

          <label htmlFor="availableRooms">
            Available Rooms
          </label>

          <input
            id="availableRooms"
            type="number"
            name="availableRooms"
            placeholder="Number of available rooms"
            min="1"
            step="1"
            value={property.availableRooms}
            onChange={handlePropertyChange}
            required
          />

          <label htmlFor="description">Property Description</label>

          <textarea
            id="description"
            name="description"
            placeholder="Describe the property, facilities, security and nearby amenities..."
            value={property.description}
            onChange={handlePropertyChange}
            rows="5"
            required
          />

        </section>

        <section className="registration-section">

          <h2>Property Photographs</h2>

          <p>
            Upload up to five clear photographs of the actual property.
          </p>

          <div className="upload-area">

            <input
              id="propertyImages"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImageChange}
              disabled={images.length >= 5 || isSubmitting}
            />

            <label htmlFor="propertyImages">
              {images.length >= 5
                ? 'Maximum photographs selected'
                : 'Choose Property Photographs'}
            </label>

            <small>
              JPG, PNG or WebP. Maximum 5MB per photograph.
            </small>

          </div>

          <div className="image-previews">

            {previews.map((preview, index) => (

              <div
                className="image-preview-item"
                key={`${preview}-${index}`}
              >

                <img
                  src={preview}
                  alt={`Property photograph ${index + 1}`}
                />

                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={() => removeImage(index)}
                  disabled={isSubmitting}
                  aria-label={`Remove photograph ${index + 1}`}
                >
                  ×
                </button>

              </div>

            ))}

          </div>

          <p className="image-count">
            {images.length} of 5 photographs selected
          </p>

        </section>

        {error && (
          <div className="registration-error" role="alert">
            {error}
          </div>
        )}

        <div className="verification-notice">
          <h3>What happens next?</h3>

          <p>
            Our administration team will review your landlord
            information and verify that the property exists.
            Your property will only become visible to students
            after both verification stages are approved.
          </p>
        </div>

        <button
          type="submit"
          className="registration-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Submitting Registration...'
            : 'Submit for Verification'}
        </button>

      </form>

    </div>
  );
}

export default LandlordRegistration;