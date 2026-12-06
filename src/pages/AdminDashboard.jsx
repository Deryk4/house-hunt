import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPropertyImages } from '../data/imageStorage';

function AdminDashboard() {
  const [submissions, setSubmissions] = useState(() =>
    JSON.parse(localStorage.getItem('landlordSubmissions') || '[]')
  );

  const [images, setImages] = useState({});
  const [activeSection, setActiveSection] = useState('Overview');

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

function updateStatus(id, field, status) {
  const submission = submissions.find(
    (item) => item.id === id
  );

  if (!submission) return;

  // A landlord must be approved first.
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

  // A rejected landlord cannot have an approved property.
  if (
    field === 'landlordStatus' &&
    status === 'Rejected' &&
    submission.propertyStatus === 'Approved'
  ) {
    alert(
      'This landlord has an approved property. Review the property status first.'
    );
    return;
  }

  const updated = submissions.map((item) =>
    item.id === id
      ? { ...item, [field]: status }
      : item
  );

  setSubmissions(updated);

  localStorage.setItem(
    'landlordSubmissions',
    JSON.stringify(updated)
  );
}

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

        <div className="admin-nav-label">WORKSPACE</div>

        <nav className="admin-navigation">

          {['Overview', 'Applications', 'Landlords', 'Properties'].map(
            (item) => (
              <button
                key={item}
                className={activeSection === item ? 'active' : ''}
                onClick={() => setActiveSection(item)}
              >
                <span className="admin-nav-icon">
                  {item === 'Overview' ? '▦' :
                   item === 'Applications' ? '▤' :
                   item === 'Landlords' ? '♙' : '⌂'}
                </span>

                {item}
              </button>
            )
          )}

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

        <div className="admin-content">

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

          {/* STATISTICS */}

          <section className="admin-overview-stats">

            <div className="overview-stat">
              <span className="stat-symbol">▤</span>
              <p>Total Applications</p>
              <h2>{total}</h2>
              <small>All landlord submissions</small>
            </div>

            <div className="overview-stat">
              <span className="stat-symbol pending-symbol">◷</span>
              <p>Pending Review</p>
              <h2>{pending}</h2>
              <small>Require your attention</small>
            </div>

            <div className="overview-stat">
              <span className="stat-symbol approved-symbol">✓</span>
              <p>Fully Approved</p>
              <h2>{approved}</h2>
              <small>Verified submissions</small>
            </div>

            <div className="overview-stat">
              <span className="stat-symbol rejected-symbol">×</span>
              <p>Rejected</p>
              <h2>{rejected}</h2>
              <small>Unsuccessful applications</small>
            </div>

          </section>

          {/* APPLICATIONS */}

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

                  <div className="application-card-top">
                    <div>
                      <span className="application-reference">
                        APPLICATION #{String(submission.id).slice(-6)}
                      </span>

                      <h3>{submission.landlord.fullName}</h3>

                      <p>
                        {submission.landlord.email} ·
                        {' '}{submission.landlord.phone}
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
                      <h3>{submission.property.title}</h3>
                      <p>⌖ {submission.property.location}</p>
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
                      <strong>{submission.property.roomType}</strong>
                    </div>

                    <div className="property-info-item">
                      <span>AVAILABLE ROOMS</span>
                      <strong>{submission.property.availableRooms}</strong>
                    </div>

                  </div>

                  <p className="admin-property-description">
                    {submission.property.description}
                  </p>

                  {/* VERIFICATION CONTROLS */}

                  <div className="admin-verification-grid">

                    <div className="admin-verification-box">

                      <div className="verification-heading">
                        <h4>Landlord Verification</h4>

                        <span className={`verification-status ${submission.landlordStatus === 'Approved' ? 'status-approved' : submission.landlordStatus === 'Rejected' ? 'status-rejected' : 'status-pending'}`}>
                          {submission.landlordStatus}
                        </span>
                      </div>

                      <div className="admin-action-buttons">

                        <button
                          className="admin-approve"
                          disabled={submission.landlordStatus === 'Approved'}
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
                          disabled={submission.landlordStatus === 'Rejected'}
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

                      </div>

                    </div>

                    <div className="admin-verification-box">

                      <div className="verification-heading">
                        <h4>Property Verification</h4>

                        <span className={`verification-status ${submission.propertyStatus === 'Approved' ? 'status-approved' : submission.propertyStatus === 'Rejected' ? 'status-rejected' : 'status-pending'}`}>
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
                          disabled={submission.propertyStatus === 'Rejected'}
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

                      </div>

                    </div>

                  </div>

                </article>

              ))

            )}

          </section>

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;