function ProfileHeader() {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] px-6 py-4" data-name="profile-header" data-file="components/ProfileHeader.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <a href="index.php" className="text-xl font-bold text-[var(--primary-color)]">
              Portfolio Vault
            </a>
            <nav className="flex space-x-4">
              <a href="index.php" className="nav-item">Home</a>
              <a href="browse.php" className="nav-item">Browse</a>
              <span className="px-4 py-2 rounded-lg text-[var(--primary-color)] bg-[var(--secondary-color)]">
                Profile
              </span>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => window.history.back()} className="btn-secondary">
              <div className="flex items-center space-x-2">
                <div className="icon-arrow-left text-lg"></div>
                <span>Back</span>
              </div>
            </button>
            
            <button className="btn-primary">
              <div className="flex items-center space-x-2">
                <div className="icon-download text-lg"></div>
                <span>Download CV</span>
              </div>
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('ProfileHeader component error:', error);
    return null;
  }
}