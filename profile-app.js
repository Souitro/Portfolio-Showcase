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
              className="btn-primary"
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

function ProfileApp() {
  try {
    const [profileData, setProfileData] = React.useState(null);

    React.useEffect(() => {
      // Get profile ID from URL params
      const params = new URLSearchParams(window.location.search);
      const profileId = params.get('id');
      
      // Mock profile data - in real app, fetch from API
      const mockProfile = {
        id: profileId || '1',
        name: "Sarah Johnson",
        role: "Senior UI/UX Designer",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
        email: "sarah.johnson@company.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        summary: "Passionate UI/UX designer with 8+ years of experience creating user-centered digital solutions. Specialized in mobile app design and design systems.",
        skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "User Research", "Design Systems"],
        experience: [
          {
            position: "Senior UI/UX Designer",
            company: "TechCorp Inc.",
            duration: "2021 - Present",
            description: "Lead design for mobile applications serving 2M+ users"
          },
          {
            position: "UI/UX Designer",
            company: "StartupXYZ",
            duration: "2019 - 2021",
            description: "Designed complete product suite from concept to launch"
          }
        ],
        education: [
          {
            degree: "Bachelor of Fine Arts",
            school: "Design University",
            year: "2016"
          }
        ],
        projects: [
          {
            title: "E-commerce Mobile App",
            description: "Complete redesign of shopping experience",
            technologies: ["Figma", "Prototyping"]
          },
          {
            title: "Design System",
            description: "Company-wide component library",
            technologies: ["Figma", "Documentation"]
          }
        ]
      };
      
      setProfileData(mockProfile);
    }, []);

    if (!profileData) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-color)] mx-auto mb-4"></div>
            <p className="text-[var(--text-secondary)]">Loading profile...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[var(--secondary-color)]" data-name="profile-app" data-file="profile-app.js">
        <ProfileHeader />
        <ProfileCV profileData={profileData} />
      </div>
    );
  } catch (error) {
    console.error('ProfileApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ProfileApp />
  </ErrorBoundary>
);