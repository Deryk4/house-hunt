import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPropertyImages } from '../data/imageStorage';

function AdminDashboard() {
  const [submissions, setSubmissions] = useState(() =>
    JSON.parse(localStorage.getItem('landlordSubmissions') || '[]')
  );

  const [images, setImages] = useState({});
  const [activeSection, setActiveSection] = useState('Overview');

  // LOAD PROPERTY IMAGES

  useEffect(() => {
    let objectUrls = [];

    async function loadImages() {
      const imageResults = {};

      for (const submission of submissions) {
        const files = await getPropertyImages(submission.id);

        imageResults[submission.id] = files.map((file) => {
          const url = URL.createObjectURL(file);
          objectUrls.push(url);
          return url;
        });
      }

      setImages(imageResults);
    }

    loadImages();

    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [submissions]);

  // UPDATE VERIFICATION STATUS

  function updateStatus(id, field, status) {
    const submission = submissions.find(
      (item) => item.id === id
    );

    if (!submission) return;

    // A landlord must be approved before their property.

    if (
      field === 'propertyStatus' &&
      status === 'Approved' &&
      submission.landlordStatus !== 'Approved'
    ) {
      alert(
        'You must approve the landlord before approving their property.'
      );
      return;
    }

    // An approved property prevents landlord rejection or reversal.

    if (
      field === 'landlordStatus' &&
      status !== 'Approved' &&
      submission.propertyStatus === 'Approved'
    ) {
      alert(
        'This landlord has an approved property. Review the property status first.'
      );
      return;
    }

    let reason = '';

    // Require feedback for rejection or requested changes.

    if (
      status === 'Rejected' ||
      status === 'Changes Requested'
    ) {
      reason = window.prompt(
        'Enter the reason for this decision:'
      );

      if (!reason || !reason.trim()) {
        alert('A reason is required.');
        return;
      }

      reason = reason.trim();
    }

    const reasonField = field.replace('Status', 'Reason');

    const updated = submissions.map((item) =>
      item.id === id
        ? {
            ...item,
            [field]: status,
            [reasonField]: reason
          }
        : item
    );

    setSubmissions(updated);

    localStorage.setItem(
      'landlordSubmissions',
      JSON.stringify(updated)
    );
  }

  // DASHBOARD STATISTICS

  const total = submissions.length;

  const pending = submissions.filter(
    (item) =>
      item.landlordStatus === 'Pending Verification' ||
      item.propertyStatus === 'Pending Verification'
  ).length;

  const approved = submissions.filter(
    (item) =>
      item.landlordStatus === 'Approved' &&
      item.propertyStatus === 'Approved'
  ).length;

  const rejected = submissions.filter(
    (item) =>
      item.landlordStatus === 'Rejected' ||
      item.propertyStatus === 'Rejected'
  ).length;

  // STATUS BADGE

  function getStatusClass(status) {
    if (status === 'Approved') {
      return 'status-approved';
    }

    if (status === 'Rejected') {
      return 'status-rejected';
    }

    if (status === 'Changes Requested') {
      return 'status-changes-requested';
    }

    return 'status-pending';
  }

  // RENDER DASHBOARD

  return (
    <div className="admin-layout">

      {/* FIXED SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="admin-brand-icon">H</div>

          <div>
            <h2>HOUSE HUNT</h2>
            <span>ADMINISTRATION</span>
          </div>
        </div>

        <div className="admin-nav-label">
          WORKSPACE
        </div>

        <nav className="admin-navigation">

          {[
            'Overview',
            'Applications',
            'Landlords',
            'Properties'
          ].map((item) => (
            <button
              key={item}
              className={activeSection === item ? 'active' : ''}
              onClick={() => setActiveSection(item)}
            >
              <span className="admin-nav-icon">
                {item === 'Overview'
                  ? '▦'
                  : item === 'Applications'
                  ? '▤'
                  : item === 'Landlords'
                  ? '♙'
                  : '⌂'}
              </span>

              {item}
            </button>
          ))}

        </nav>

        <div className="admin-sidebar-bottom">

          <div className="admin-profile">
            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>Platform Manager</span>
            </div>
          </div>

          <Link to="/" className="admin-exit">
            ← Back to Website
          </Link>

        </div>

      </aside>

      {/* MAIN WORKSPACE */}

      <main className="admin-workspace">

        {/* PAGE HEADER */}

        <header className="admin-topbar">

          <div>
            <span className="admin-breadcrumb">
              HOUSE HUNT / ADMIN
            </span>

            <h1>{activeSection}</h1>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-online-dot"></span>
            System Online
          </div>

        </header>

        {/* ALL DASHBOARD CONTENT MUST REMAIN INSIDE THIS CONTAINER */}

        <div className="admin-content">

          {/* WELCOME SECTION */}

          <section className="admin-welcome">

            <div>
              <span>MANAGEMENT CONSOLE</span>

              <h2>Welcome back, Administrator.</h2>

              <p>
                Here's what's happening across your housing platform.
              </p>
            </div>

            <div className="admin-date">
              {new Date().toLocaleDateString('en-KE', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </div>

          </section>

          {/* OVERVIEW STATISTICS */}

          {activeSection === 'Overview' && (

            <section className="admin-overview-stats">

              <div className="overview-stat">
                <span className="stat-symbol">▤</span>

                <p>Total Applications</p>

                <h2>{total}</h2>

                <small>All landlord submissions</small>
              </div>

              <div className="overview-stat">
                <span className="stat-symbol pending-symbol">
                  ◷
                </span>

                <p>Pending Review</p>

                <h2>{pending}</h2>

                <small>Require your attention</small>
              </div>

              <div className="overview-stat">
                <span className="stat-symbol approved-symbol">
                  ✓
                </span>

                <p>Fully Approved</p>

                <h2>{approved}</h2>

                <small>Verified submissions</small>
              </div>

              <div className="overview-stat">
                <span className="stat-symbol rejected-symbol">
                  ×
                </span>

                <p>Rejected</p>

                <h2>{rejected}</h2>

                <small>Unsuccessful applications</small>
              </div>

            </section>

          )}

          {/* APPLICATIONS SECTION */}

          {(activeSection === 'Overview' ||
            activeSection === 'Applications') && (

            <section className="admin-applications-section">

              <div className="admin-section-heading">

                <div>
                  <span>VERIFICATION CENTRE</span>
                  <h2>Landlord Applications</h2>
                </div>

                <span className="application-count">
                  {submissions.length} applications
                </span>

              </div>

              {submissions.length === 0 ? (

                <div className="admin-empty-state">
                  <div>▤</div>

                  <h3>No applications yet</h3>

                  <p>
                    New landlord registrations will appear here
                    when they are submitted.
                  </p>
                </div>

              ) : (

                submissions.map((submission) => (

                  <article
                    className="admin-application-card"
                    key={submission.id}
                  >

                    {/* APPLICATION HEADER */}

                    <div className="application-card-top">

                      <div>
                        <span className="application-reference">
                          APPLICATION #{String(submission.id).slice(-6)}
                        </span>

                        <h3>
                          {submission.landlord.fullName}
                        </h3>

                        <p>
                          {submission.landlord.email} ·{' '}
                          {submission.landlord.phone}
                        </p>
                      </div>

                      <span className="application-submitted">
                        {new Date(
                          submission.submittedAt
                        ).toLocaleDateString()}
                      </span>

                    </div>

                    {/* PROPERTY PHOTOGRAPHS */}

                    <div className="admin-property-gallery">

                      {images[submission.id]?.length > 0 ? (

                        images[submission.id].map((image, index) => (

                          <img
                            key={index}
                            src={image}
                            alt={`Property ${index + 1}`}
                          />

                        ))

                      ) : (

                        <div className="admin-no-images">
                          No photographs available
                        </div>

                      )}

                    </div>

                    {/* PROPERTY INFORMATION */}

                    <div className="admin-property-information">

                      <div className="property-info-main">
                        <span>PROPERTY SUBMISSION</span>

                        <h3>
                          {submission.property.title}
                        </h3>

                        <p>
                          ⌖ {submission.property.location}
                        </p>
                      </div>

                      <div className="property-info-item">
                        <span>MONTHLY RENT</span>

                        <strong>
                          KSh {Number(
                            submission.property.price
                          ).toLocaleString()}
                        </strong>
                      </div>

                      <div className="property-info-item">
                        <span>ROOM TYPE</span>

                        <strong>
                          {submission.property.roomType}
                        </strong>
                      </div>

                      <div className="property-info-item">
                        <span>AVAILABLE ROOMS</span>

                        <strong>
                          {submission.property.availableRooms}
                        </strong>
                      </div>

                    </div>

                    <p className="admin-property-description">
                      {submission.property.description}
                    </p>

                    {/* VERIFICATION CONTROLS */}

                    <div className="admin-verification-grid">

                      {/* LANDLORD VERIFICATION */}

                      <div className="admin-verification-box">

                        <div className="verification-heading">

                          <h4>Landlord Verification</h4>

                          <span
                            className={`verification-status ${getStatusClass(
                              submission.landlordStatus
                            )}`}
                          >
                            {submission.landlordStatus}
                          </span>

                        </div>

                        <div className="admin-action-buttons">

                          <button
                            className="admin-approve"
                            disabled={
                              submission.landlordStatus === 'Approved'
                            }
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'landlordStatus',
                                'Approved'
                              )
                            }
                          >
                            Approve Landlord
                          </button>

                          <button
                            className="admin-reject"
                            disabled={
                              submission.landlordStatus === 'Rejected'
                            }
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'landlordStatus',
                                'Rejected'
                              )
                            }
                          >
                            Reject
                          </button>

                          <button
                            className="admin-request-changes"
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'landlordStatus',
                                'Changes Requested'
                              )
                            }
                          >
                            Request Changes
                          </button>

                        </div>

                      </div>

                      {/* PROPERTY VERIFICATION */}

                      <div className="admin-verification-box">

                        <div className="verification-heading">

                          <h4>Property Verification</h4>

                          <span
                            className={`verification-status ${getStatusClass(
                              submission.propertyStatus
                            )}`}
                          >
                            {submission.propertyStatus}
                          </span>

                        </div>

                        <div className="admin-action-buttons">

                          <button
                            className="admin-approve"
                            disabled={
                              submission.propertyStatus === 'Approved' ||
                              submission.landlordStatus !== 'Approved'
                            }
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'propertyStatus',
                                'Approved'
                              )
                            }
                          >
                            Approve Property
                          </button>

                          <button
                            className="admin-reject"
                            disabled={
                              submission.propertyStatus === 'Rejected'
                            }
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'propertyStatus',
                                'Rejected'
                              )
                            }
                          >
                            Reject
                          </button>

                          <button
                            className="admin-request-changes"
                            onClick={() =>
                              updateStatus(
                                submission.id,
                                'propertyStatus',
                                'Changes Requested'
                              )
                            }
                          >
                            Request Changes
                          </button>

                        </div>

                      </div>

                    </div>

                    {/* ADMIN FEEDBACK */}

                    {submission.landlordReason && (

                      <div className="admin-review-feedback">
                        <strong>Landlord Review Feedback</strong>
                        <p>{submission.landlordReason}</p>
                      </div>

                    )}

                    {submission.propertyReason && (

                      <div className="admin-review-feedback">
                        <strong>Property Review Feedback</strong>
                        <p>{submission.propertyReason}</p>
                      </div>

                    )}

                  </article>

                ))

              )}

            </section>

          )}

          {/* LANDLORDS SECTION */}

          {activeSection === 'Landlords' && (

            <section className="admin-applications-section">

              <div className="admin-section-heading">

                <div>
                  <span>LANDLORD DIRECTORY</span>
                  <h2>Registered Landlords</h2>
                </div>

                <span className="application-count">
                  {submissions.length} landlords
                </span>

              </div>

              {submissions.length === 0 ? (

                <div className="admin-empty-state">
                  <h3>No registered landlords</h3>

                  <p>
                    Landlord registrations will appear here.
                  </p>
                </div>

              ) : (

                <div className="admin-landlords-list">

                  {submissions.map((submission) => (

                    <article
                      className="admin-landlord-card"
                      key={submission.id}
                    >

                      <div className="admin-landlord-avatar">
                        {submission.landlord.fullName
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="admin-landlord-details">

                        <h3>
                          {submission.landlord.fullName}
                        </h3>

                        <p>
                          {submission.landlord.email}
                        </p>

                        <span>
                          {submission.landlord.phone}
                        </span>

                        <small>
                          Property: {submission.property.title}
                        </small>

                      </div>

                      <span
                        className={`admin-landlord-status verification-status ${getStatusClass(
                          submission.landlordStatus
                        )}`}
                      >
                        {submission.landlordStatus}
                      </span>

                    </article>

                  ))}

                </div>

              )}

            </section>

          )}

          {/* PROPERTIES SECTION */}

          {activeSection === 'Properties' && (

            <section className="admin-applications-section">

              <div className="admin-section-heading">

                <div>
                  <span>PROPERTY MANAGEMENT</span>
                  <h2>Submitted Properties</h2>
                </div>

                <span className="application-count">
                  {submissions.length} properties
                </span>

              </div>

              {submissions.length === 0 ? (

                <div className="admin-empty-state">
                  <h3>No properties submitted</h3>

                  <p>
                    Property submissions will appear here.
                  </p>
                </div>

              ) : (

                <div className="admin-properties-grid">

                  {submissions.map((submission) => (

                    <article
                      className="admin-property-card"
                      key={submission.id}
                    >

                      {/* PROPERTY IMAGE */}

                      <div className="admin-property-image">

                        {images[submission.id]?.length > 0 ? (

                          <img
                            src={images[submission.id][0]}
                            alt={submission.property.title}
                          />

                        ) : (

                          <div className="admin-property-image-placeholder">
                            HOUSE HUNT
                          </div>

                        )}

                        <span
                          className={`verification-status ${getStatusClass(
                            submission.propertyStatus
                          )}`}
                        >
                          {submission.propertyStatus}
                        </span>

                        <span className="admin-image-count">
                          {images[submission.id]?.length || 0} Photos
                        </span>

                      </div>

                      {/* PROPERTY DETAILS */}

                      <div className="admin-property-card-content">

                        <div className="admin-property-card-heading">

                          <div>
                            <span>PROPERTY SUBMISSION</span>

                            <h3>
                              {submission.property.title}
                            </h3>
                          </div>

                          <div className="admin-property-price">

                            <strong>
                              KSh {Number(
                                submission.property.price
                              ).toLocaleString()}
                            </strong>

                            <small>/ month</small>

                          </div>

                        </div>

                        <p className="admin-property-location">
                          ⌖ {submission.property.location}
                        </p>

                        {/* PROPERTY FEATURES */}

                        <div className="admin-property-features">

                          <div>
                            <span>ROOM TYPE</span>

                            <strong>
                              {submission.property.roomType}
                            </strong>
                          </div>

                          <div>
                            <span>AVAILABLE</span>

                            <strong>
                              {submission.property.availableRooms} Rooms
                            </strong>
                          </div>

                        </div>

                        {/* LANDLORD DETAILS */}

                        <div className="admin-property-landlord">

                          <div className="admin-property-landlord-avatar">
                            {submission.landlord.fullName
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <span>PROPERTY OWNER</span>

                            <strong>
                              {submission.landlord.fullName}
                            </strong>

                            <small>
                              {submission.landlord.phone}
                            </small>
                          </div>

                        </div>

                        {/* PROPERTY REVIEW FEEDBACK */}

                        {submission.propertyReason && (

                          <div className="admin-review-feedback">
                            <strong>Property Review Feedback</strong>

                            <p>
                              {submission.propertyReason}
                            </p>
                          </div>

                        )}

                      </div>

                    </article>

                  ))}

                </div>

              )}

            </section>

          )}

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;