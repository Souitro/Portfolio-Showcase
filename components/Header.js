function Header({ user, onLogin, onLogout, currentView, setCurrentView }) {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] p-6" data-name="header" data-file="components/Header.js">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setCurrentView('home')}
              className="text-xl font-bold text-[var(--primary-color)]"
            >
              Portfolio Vault
            </button>
            
            <nav className="flex space-x-2">
              <a 
                href="browse.php"
                className="nav-item"
              >
                Browse
              </a>
              {user && user.role === 'admin' && (
                <button 
                  onClick={() => setCurrentView('admin')}
                  className={`nav-item ${currentView === 'admin' ? 'text-[var(--primary-color)] bg-[var(--secondary-color)]' : ''}`}
                >
                  Admin
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                    <div className="icon-user text-sm text-white"></div>
                  </div>
                  <span className="text-[var(--text-primary)] font-medium">{user.name}</span>
                  <span className="text-xs px-2 py-1 bg-[var(--accent-color)] text-white rounded-full">
                    {user.role}
                  </span>
                </div>
                <button 
                  onClick={onLogout}
                  className="text-[var(--text-secondary)] hover:text-[var(--primary-color)]"
                >
                  <div className="icon-log-out text-lg"></div>
                </button>
              </div>
            ) : (
              <button 
                onClick={onLogin}
                className="btn-primary"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}