
import { useState } from 'react';
import AdminDashboard from './AdminDashboard';
import AdminLogin from './AdminLogin';

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(sessionStorage.getItem('adminToken'))
  );

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    setIsLoggedIn(false);
  };

  return (
    <div className="admin-page">
      {isLoggedIn ? (
        <>
          <header className="admin-header">
            <div>
              <h1>Moghals Rest Homes</h1>
              <p>Administrator Panel</p>
            </div>

            <button onClick={handleLogout}>
              Logout
            </button>
          </header>

          <AdminDashboard />
        </>
      ) : (
        <AdminLogin onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default AdminPage;
