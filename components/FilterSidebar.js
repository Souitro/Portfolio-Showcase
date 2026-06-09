function FilterSidebar({ selectedFilters, setSelectedFilters }) {
  try {
    const roles = ['UI/UX Designer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist', 'Product Manager'];
    const skills = ['React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'Figma', 'Adobe XD', 'TypeScript'];
    const experienceLevels = ['Junior (0-2 years)', 'Mid (2-5 years)', 'Senior (5+ years)'];

    const handleRoleChange = (role) => {
      setSelectedFilters(prev => ({
        ...prev,
        role: prev.role === role ? '' : role
      }));
    };

    const handleSkillToggle = (skill) => {
      setSelectedFilters(prev => ({
        ...prev,
        skills: prev.skills.includes(skill)
          ? prev.skills.filter(s => s !== skill)
          : [...prev.skills, skill]
      }));
    };

    const clearFilters = () => {
      setSelectedFilters({ role: '', skills: [], experience: '' });
    };

    return (
      <div className="w-80 bg-white min-h-screen border-r border-[var(--border-color)] p-6" data-name="filter-sidebar" data-file="components/FilterSidebar.js">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button onClick={clearFilters} className="text-sm text-[var(--primary-color)] hover:underline">
            Clear All
          </button>
        </div>

        {/* Role Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Role</h4>
          <div className="space-y-2">
            {roles.map(role => (
              <label key={role} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  checked={selectedFilters.role === role}
                  onChange={() => handleRoleChange(role)}
                  className="mr-3 text-[var(--primary-color)]"
                />
                <span className="text-sm">{role}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Skills Filter */}
        <div className="mb-6">
          <h4 className="font-medium mb-3">Skills</h4>
          <div className="space-y-2">
            {skills.map(skill => (
              <label key={skill} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedFilters.skills.includes(skill)}
                  onChange={() => handleSkillToggle(skill)}
                  className="mr-3 text-[var(--primary-color)]"
                />
                <span className="text-sm">{skill}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FilterSidebar component error:', error);
    return null;
  }
}