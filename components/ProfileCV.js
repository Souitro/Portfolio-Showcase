function ProfileCV({ profileData }) {
  try {
    return (
      <div className="max-w-4xl mx-auto p-6" data-name="profile-cv" data-file="components/ProfileCV.js">
        {/* Header Section */}
        <div className="card mb-6">
          <div className="flex items-start space-x-6">
            <img 
              src={profileData.image} 
              alt={profileData.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-[var(--border-color)]"
            />
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{profileData.name}</h1>
              <h2 className="text-xl text-[var(--primary-color)] mb-4">{profileData.role}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[var(--text-secondary)]">
                <div className="flex items-center space-x-2">
                  <div className="icon-mail text-lg"></div>
                  <span>{profileData.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-phone text-lg"></div>
                  <span>{profileData.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-map-pin text-lg"></div>
                  <span>{profileData.location}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-[var(--secondary-color)] rounded-lg">
            <p className="text-[var(--text-secondary)]">{profileData.summary}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Experience Section */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <div className="icon-briefcase text-xl text-[var(--primary-color)]"></div>
                <span>Experience</span>
              </h3>
              <div className="space-y-4">
                {profileData.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-[var(--primary-color)] pl-4">
                    <h4 className="font-semibold">{exp.position}</h4>
                    <p className="text-[var(--primary-color)] font-medium">{exp.company}</p>
                    <p className="text-sm text-[var(--text-secondary)] mb-2">{exp.duration}</p>
                    <p className="text-[var(--text-secondary)]">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Section */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <div className="icon-folder text-xl text-[var(--accent-color)]"></div>
                <span>Featured Projects</span>
              </h3>
              <div className="space-y-4">
                {profileData.projects.map((project, index) => (
                  <div key={index} className="p-4 bg-[var(--secondary-color)] rounded-lg">
                    <h4 className="font-semibold mb-2">{project.title}</h4>
                    <p className="text-[var(--text-secondary)] mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-white text-xs rounded border">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Skills Section */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <div className="icon-zap text-xl text-[var(--accent-color)]"></div>
                <span>Skills</span>
              </h3>
              <div className="space-y-2">
                {profileData.skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{skill}</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-[var(--primary-color)] h-2 rounded-full" 
                        style={{width: `${85 + Math.random() * 15}%`}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <div className="icon-graduation-cap text-xl text-[var(--primary-color)]"></div>
                <span>Education</span>
              </h3>
              <div className="space-y-3">
                {profileData.education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="text-[var(--text-secondary)]">{edu.school}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProfileCV component error:', error);
    return null;
  }
}