class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-black"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [currentView, setCurrentView] = React.useState('home');
    const [user, setUser] = React.useState(null);
    const [showLoginModal, setShowLoginModal] = React.useState(false);

    React.useEffect(() => {
      const storedUser = localStorage.getItem('portfolioUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }, []);

    const handleLogin = (userData) => {
      setUser(userData);
      localStorage.setItem('portfolioUser', JSON.stringify(userData));
      setShowLoginModal(false);
      if (userData.role === 'employee') {
        setCurrentView('dashboard');
      }
    };

    const handleLogout = () => {
      setUser(null);
      localStorage.removeItem('portfolioUser');
      setCurrentView('home');
    };

    const renderMainContent = () => {
      if (currentView === 'dashboard' && user) {
        return <UserDashboard user={user} onLogout={handleLogout} />;
      }
      
      return (
        <div className="min-h-screen flex" data-name="home-layout" data-file="app.js">
          {/* Left Side - 3D Design */}
          <div className="w-1/2 bg-gradient-to-br from-[var(--primary-color)] via-purple-600 to-[var(--accent-color)] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80" 
                 style={{backgroundImage: 'url(https://app.trickle.so/storage/tasks/storage/generated_images/1756892624632.png)'}}></div>
            
            {/* Floating elements for 3D effect */}
            <div className="absolute top-20 left-10 w-16 h-16 bg-white bg-opacity-20 rounded-lg animate-pulse"></div>
            <div className="absolute top-40 right-20 w-12 h-12 bg-white bg-opacity-15 rounded-full animate-bounce"></div>
            <div className="absolute bottom-32 left-1/4 w-20 h-8 bg-white bg-opacity-25 rounded-lg animate-pulse"></div>
            <div className="absolute bottom-20 right-1/3 w-14 h-14 bg-white bg-opacity-20 rounded-xl animate-bounce"></div>
            
            {/* Central content */}
            <div className="relative z-10 text-center text-white">
              <div className="icon-briefcase text-6xl mb-4 opacity-90"></div>
              <h2 className="text-3xl font-bold mb-2">Portfolio Showcase</h2>
              <p className="text-lg opacity-80">Where creativity meets opportunity</p>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-1/2 flex flex-col">
            <Header 
              user={user} 
              onLogin={() => setShowLoginModal(true)} 
              onLogout={handleLogout}
              currentView={currentView}
              setCurrentView={setCurrentView}
            />
            
            <main className="flex-1 p-8 bg-[var(--secondary-color)]">
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                  <h1 className="text-5xl font-bold mb-6 text-gradient">
                    Mini Portfolio Vault
                  </h1>
                  <p className="text-xl text-[var(--text-secondary)] mb-8">
                    Showcase your work, connect with talent, and build your professional presence
                  </p>
                  
                  {!user && (
                    <div className="space-x-4">
                      <button 
                        onClick={() => setShowLoginModal(true)}
                        className="btn-primary"
                      >
                        Get Started
                      </button>
                      <button 
                        onClick={() => setCurrentView('browse')}
                        className="btn-secondary"
                      >
                        Browse Portfolios
                      </button>
                    </div>
                  )}
                </div>

                {currentView === 'browse' && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-center mb-8">Featured Portfolios</h2>
                    <div className="grid gap-6">
                      <PortfolioCard 
                        name="Sarah Johnson"
                        role="UI/UX Designer"
                        image="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
                        projects={12}
                        skills={["Figma", "Adobe XD", "Prototyping"]}
                      />
                      <PortfolioCard 
                        name="Alex Chen"
                        role="Frontend Developer"
                        image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
                        projects={8}
                        skills={["React", "TypeScript", "CSS"]}
                      />
                    </div>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      );
    };

    return (
      <div data-name="app" data-file="app.js">
        {renderMainContent()}
        
        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onLogin={handleLogin}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);