function PortfolioCard({ name, role, image, projects, skills }) {
  try {
    return (
      <div 
        className="card hover:shadow-md transition-shadow cursor-pointer" 
        onClick={() => window.location.href = `profile.php?id=${name.toLowerCase().replace(' ', '-')}`}
        data-name="portfolio-card" 
        data-file="components/PortfolioCard.js"
      >
        <div className="flex items-center space-x-4">
          <img 
            src={image} 
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[var(--border-color)]"
          />
          
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{name}</h3>
            <p className="text-[var(--text-secondary)] mb-2">{role}</p>
            
            <div className="flex items-center space-x-4 text-sm text-[var(--text-secondary)] mb-3">
              <div className="flex items-center space-x-1">
                <div className="icon-folder text-lg text-[var(--primary-color)]"></div>
                <span>{projects} Projects</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="icon-star text-lg text-[var(--accent-color)]"></div>
                <span>4.8 Rating</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-[var(--secondary-color)] text-[var(--text-primary)] rounded-full text-sm border border-[var(--border-color)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => window.location.href = `profile.php?id=${name.toLowerCase().replace(' ', '-')}`}
              className="p-2 hover:bg-[var(--hover-bg)] rounded-lg transition-colors"
            >
              <div className="icon-eye text-xl text-[var(--primary-color)]"></div>
            </button>
            <button className="p-2 hover:bg-[var(--hover-bg)] rounded-lg transition-colors">
              <div className="icon-external-link text-xl text-[var(--text-secondary)]"></div>
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PortfolioCard component error:', error);
    return null;
  }
}