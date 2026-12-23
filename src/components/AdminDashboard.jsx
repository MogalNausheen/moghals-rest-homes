
import { useEffect, useState } from 'react';
import API_BASE_URL from '../config/api';

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Get all booking enquiries
  const fetchBookings = async () => {
    try {
      const token = sessionStorage.getItem('adminToken');

const response = await fetch(`${API_BASE_URL}/api/bookings`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

      if (response.status === 401) {
  sessionStorage.removeItem('adminToken');
  window.location.reload();
  return;
}

if (!response.ok) {
  throw new Error('Unable to fetch bookings.');
}

      const data = await response.json();
      setBookings(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Update booking status
  const updateBookingStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings/${id}/status`, {
          method: 'PATCH',
          headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`
},
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update status.');
      }

      // Refresh the booking list
      await fetchBookings();

    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return <p>Loading bookings...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
const filteredBookings = bookings.filter((booking) => {
  const matchesSearch =
    booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.phone.includes(searchTerm);

  const matchesStatus =
    statusFilter === 'All' || booking.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  return (
    <div className="admin-dashboard">
      <div className="dashboard-title">
  <h2>Booking Enquiries</h2>
  <button onClick={fetchBookings}>Refresh Bookings</button>
</div>

      <div className="dashboard-summary">
  <div className="summary-card">
    <h3>Total Enquiries</h3>
    <p>{bookings.length}</p>
  </div>

  <div className="summary-card">
    <h3>Pending Enquiries</h3>
    <p>{bookings.filter((booking) => booking.status === 'Pending').length}</p>
  </div>

  <div className="summary-card">
    <h3>Confirmed Enquiries</h3>
    <p>{bookings.filter((booking) => booking.status === 'Confirmed').length}</p>
  </div>
</div>
      <input
  type="text"
  placeholder="Search by guest name or phone..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="booking-search"
/>
<select
  className="booking-filter"
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option value="All">All Bookings</option>
  <option value="Pending">Pending</option>
  <option value="Confirmed">Confirmed</option>
  <option value="Rejected">Rejected</option>
</select>
     {filteredBookings.length === 0 ? (
  <p>
    {searchTerm ? 'No matching bookings found.' : 'No booking enquiries yet.'}
  </p>
) : (
  filteredBookings.map((booking) => (
          <div className="booking-card" key={booking._id}>
            <h3>{booking.guestName}</h3>
            <p>
  Submitted on: {new Date(booking.createdAt).toLocaleDateString('en-IN')}
</p>
            <p>Phone: {booking.phone}</p>
            <p>Email: {booking.email || 'Not provided'}</p>
            <p>Suite: {booking.room}</p>
            <p>Check-in: {booking.checkIn.split('T')[0]}</p>
            <p>Check-out: {booking.checkOut.split('T')[0]}</p>
            <p>Guests: {booking.guests}</p>
            <p>
  Status:
  <span className={`status-badge ${booking.status.toLowerCase()}`}>
    {booking.status}
  </span>
</p>

            <div className="booking-actions">
              <button
                onClick={() => updateBookingStatus(booking._id, 'Confirmed')}
                disabled={booking.status === 'Confirmed'}
              >
                Confirm
              </button>

              <button
                onClick={() => updateBookingStatus(booking._id, 'Rejected')}
                disabled={booking.status === 'Rejected'}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;
