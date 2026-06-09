function BrowseHeader({ searchQuery, setSearchQuery }) {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] px-6 py-4" data-name="browse-header" data-file="components/BrowseHeader.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <a href="index.php" className="text-xl font-bold text-[var(--primary-color)]">
              Portfolio Vault
            </a>
            <nav className="flex space-x-4">
              <a href="index.php" className="nav-item">Home</a>
              <span className="px-4 py-2 rounded-lg text-[var(--primary-color)] bg-[var(--secondary-color)]">
                Browse
              </span>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <div className="icon-search text-lg text-[var(--text-secondary)]"></div>
              </div>
              <input
                type="text"
                placeholder="Search portfolios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
              />
            </div>
            
            <a href="index.php" className="btn-secondary">
              Sign In
            </a>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('BrowseHeader component error:', error);
    return null;
  }
}function BrowseHeader({ searchQuery, setSearchQuery }) {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] px-6 py-4" data-name="browse-header" data-file="components/BrowseHeader.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <a href="index.php" className="text-xl font-bold text-[var(--primary-color)]">
              Portfolio Vault
            </a>
            <nav className="flex space-x-4">
              <a href="index.php" className="nav-item">Home</a>
              <span className="px-4 py-2 rounded-lg text-[var(--primary-color)] bg-[var(--secondary-color)]">
                Browse
              </span>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <div className="icon-search text-lg text-[var(--text-secondary)]"></div>
              </div>
              <input
                type="text"
                placeholder="Search portfolios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
              />
            </div>
            
            <a href="index.php" className="btn-secondary">
              Sign In
            </a>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('BrowseHeader component error:', error);
    return null;
  }
}