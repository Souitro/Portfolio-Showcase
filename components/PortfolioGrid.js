function PortfolioGrid({ searchQuery, selectedFilters }) {
  try {
    const [portfolios] = React.useState([
      {
        id: 1,
        name: "Sarah Johnson",
        role: "UI/UX Designer",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
        projects: 12,
        skills: ["Figma", "Adobe XD", "React"],
        experience: "Senior (5+ years)",
        rating: 4.8
      },
      {
        id: 2,
        name: "Alex Chen",
        role: "Frontend Developer",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
        projects: 8,
        skills: ["React", "TypeScript", "Node.js"],
        experience: "Mid (2-5 years)",
        rating: 4.9
      },
      {
        id: 3,
        name: "Maria Garcia",
        role: "Full Stack Developer",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
        projects: 15,
        skills: ["Vue.js", "Python", "Node.js"],
        experience: "Senior (5+ years)",
        rating: 4.7
      },
      {
        id: 4,
        name: "David Kim",
        role: "Backend Developer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
        projects: 10,
        skills: ["Python", "Node.js", "Angular"],
        experience: "Mid (2-5 years)",
        rating: 4.6
      }
    ]);

    const filteredPortfolios = React.useMemo(() => {
      return portfolios.filter(portfolio => {
        const matchesSearch = portfolio.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            portfolio.role.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesRole = !selectedFilters.role || portfolio.role === selectedFilters.role;
        
        const matchesSkills = selectedFilters.skills.length === 0 || 
                            selectedFilters.skills.some(skill => portfolio.skills.includes(skill));

        return matchesSearch && matchesRole && matchesSkills;
      });
    }, [portfolios, searchQuery, selectedFilters]);

    return (
      <div className="flex-1 p-6" data-name="portfolio-grid" data-file="components/PortfolioGrid.js">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Browse Portfolios</h2>
          <p className="text-[var(--text-secondary)]">
            Showing {filteredPortfolios.length} of {portfolios.length} portfolios
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPortfolios.map(portfolio => (
            <PortfolioCard key={portfolio.id} {...portfolio} />
          ))}
        </div>

        {filteredPortfolios.length === 0 && (
          <div className="text-center py-12">
            <div className="icon-search text-4xl text-[var(--text-secondary)] mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">No portfolios found</h3>
            <p className="text-[var(--text-secondary)]">
              Try adjusting your search or filters to find more results.
            </p>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('PortfolioGrid component error:', error);
    return null;
  }
}