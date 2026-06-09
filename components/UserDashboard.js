function UserDashboard({ user, onLogout }) {
  try {
    const [activeTab, setActiveTab] = React.useState('overview');
    const [portfolioItems, setPortfolioItems] = React.useState([
      {
        id: 1,
        title: "E-commerce Website Redesign",
        type: "Web Design",
        status: "public",
        views: 124,
        date: "2024-12-15"
      },
      {
        id: 2,
        title: "Mobile Banking App",
        type: "Mobile App",
        status: "private",
        views: 67,
        date: "2024-12-10"
      }
    ]);

    const tabs = [
      { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
      { id: 'portfolio', label: 'Portfolio', icon: 'folder' },
      { id: 'profile', label: 'Profile', icon: 'user' },
      { id: 'settings', label: 'Settings', icon: 'settings' }
    ];

    const renderContent = () => {
      switch (activeTab) {
        case 'overview':
          return (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[var(--text-secondary)] text-sm">Total Projects</p>
                      <p className="text-2xl font-bold">{portfolioItems.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                      <div className="icon-folder text-xl text-[var(--primary-color)]"></div>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[var(--text-secondary)] text-sm">Total Views</p>
                      <p className="text-2xl font-bold">191</p>
                    </div>
                    <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                      <div className="icon-eye text-xl text-[var(--accent-color)]"></div>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[var(--text-secondary)] text-sm">Profile Views</p>
                      <p className="text-2xl font-bold">48</p>
                    </div>
                    <div className="w-12 h-12 bg-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                      <div className="icon-users text-xl text-[var(--primary-color)]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
          
        case 'portfolio':
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">My Portfolio</h3>
                <button className="btn-primary">
                  <div className="flex items-center space-x-2">
                    <div className="icon-plus text-lg"></div>
                    <span>Add Project</span>
                  </div>
                </button>
              </div>
              
              <div className="space-y-4">
                {portfolioItems.map(item => (
                  <div key={item.id} className="card">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-[var(--text-primary)]">{item.title}</h4>
                        <p className="text-[var(--text-secondary)] text-sm">{item.type}</p>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-[var(--text-secondary)]">
                        <span className={`px-3 py-1 rounded-full text-xs ${item.status === 'public' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {item.status}
                        </span>
                        <span>{item.views} views</span>
                        <span>{item.date}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button className="p-2 hover:bg-[var(--hover-bg)] rounded-lg">
                          <div className="icon-edit text-lg text-[var(--text-secondary)]"></div>
                        </button>
                        <button className="p-2 hover:bg-[var(--hover-bg)] rounded-lg">
                          <div className="icon-trash-2 text-lg text-red-500"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
          
        default:
          return (
            <div className="text-center py-12">
              <p className="text-[var(--text-secondary)]">Coming soon...</p>
            </div>
          );
      }
    };

    return (
      <div className="min-h-screen bg-[var(--secondary-color)]" data-name="user-dashboard" data-file="components/UserDashboard.js">
        {/* Header */}
        <div className="bg-white border-b border-[var(--border-color)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-[var(--primary-color)]">Dashboard</h1>
              <span className="text-[var(--text-secondary)]">Welcome back, {user.name}</span>
            </div>
            <button onClick={onLogout} className="btn-secondary">
              Sign Out
            </button>
          </div>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 bg-white min-h-screen border-r border-[var(--border-color)] p-6">
            <nav className="space-y-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
                  }`}
                >
                  <div className={`icon-${tab.icon} text-lg`}></div>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UserDashboard component error:', error);
    return null;
  }
}