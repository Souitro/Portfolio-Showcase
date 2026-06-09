function ProjectsManager({ projects, setProjects, userId }) {
  try {
    const [showModal, setShowModal] = React.useState(false);
    const [editingItem, setEditingItem] = React.useState(null);
    const [formData, setFormData] = React.useState({
      title: '',
      description: '',
      project_image: '',
      technologies: [],
      project_url: ''
    });
    const [techInput, setTechInput] = React.useState('');

    const handleAdd = () => {
      setEditingItem(null);
      setFormData({ title: '', description: '', project_image: '', technologies: [], project_url: '' });
      setTechInput('');
      setShowModal(true);
    };

    const handleEdit = (item) => {
      setEditingItem(item);
      setFormData(item.objectData);
      setTechInput('');
      setShowModal(true);
    };

    const addTechnology = () => {
      if (techInput.trim() && !formData.technologies.includes(techInput.trim())) {
        setFormData(prev => ({
          ...prev,
          technologies: [...prev.technologies, techInput.trim()]
        }));
        setTechInput('');
      }
    };

    const removeTechnology = (tech) => {
      setFormData(prev => ({
        ...prev,
        technologies: prev.technologies.filter(t => t !== tech)
      }));
    };

    const handleSave = async () => {
      try {
        const dataToSave = { ...formData, user_id: userId };
        
        if (editingItem) {
          await trickleUpdateObject('projects', editingItem.objectId, dataToSave);
          setProjects(prev => prev.map(item => 
            item.objectId === editingItem.objectId 
              ? { ...item, objectData: dataToSave }
              : item
          ));
        } else {
          const newItem = await trickleCreateObject('projects', dataToSave);
          setProjects(prev => [...prev, newItem]);
        }
        
        setShowModal(false);
      } catch (error) {
        console.error('Error saving project:', error);
      }
    };

    const handleDelete = async (item) => {
      if (confirm('Are you sure you want to delete this project?')) {
        try {
          await trickleDeleteObject('projects', item.objectId);
          setProjects(prev => prev.filter(proj => proj.objectId !== item.objectId));
        } catch (error) {
          console.error('Error deleting project:', error);
        }
      }
    };

    return (
      <div className="space-y-6" data-name="projects-manager" data-file="components/ProjectsManager.js">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">Projects</h3>
          <button onClick={handleAdd} className="btn-primary">
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-lg"></div>
              <span>Add Project</span>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map(item => (
            <div key={item.objectId} className="card">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{item.objectData.title}</h4>
                  <p className="text-[var(--text-secondary)] mb-3">{item.objectData.description}</p>
                  
                  {item.objectData.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.objectData.technologies.map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-[var(--secondary-color)] text-xs rounded border">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {item.objectData.project_url && (
                    <a href={item.objectData.project_url} target="_blank" className="text-[var(--primary-color)] text-sm hover:underline">
                      View Project →
                    </a>
                  )}
                </div>
                
                <div className="flex space-x-1">
                  <button onClick={() => handleEdit(item)} className="p-1 hover:bg-[var(--hover-bg)] rounded">
                    <div className="icon-edit text-sm text-[var(--text-secondary)]"></div>
                  </button>
                  <button onClick={() => handleDelete(item)} className="p-1 hover:bg-[var(--hover-bg)] rounded">
                    <div className="icon-trash-2 text-sm text-red-500"></div>
                  </button>
                </div>
              </div>
              
              {item.objectData.project_image && (
                <img 
                  src={item.objectData.project_image} 
                  alt="Project" 
                  className="w-full h-48 object-cover rounded border"
                />
              )}
            </div>
          ))}
          
          {projects.length === 0 && (
            <div className="text-center py-8 text-[var(--text-secondary)]">
              No projects added yet. Click "Add Project" to get started.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
              <h3 className="text-lg font-semibold mb-4">
                {editingItem ? 'Edit Project' : 'Add Project'}
              </h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
                <textarea
                  placeholder="Project Description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg h-24"
                />
                <input
                  type="url"
                  placeholder="Project Image URL (optional)"
                  value={formData.project_image}
                  onChange={(e) => setFormData(prev => ({...prev, project_image: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
                <input
                  type="url"
                  placeholder="Project URL (optional)"
                  value={formData.project_url}
                  onChange={(e) => setFormData(prev => ({...prev, project_url: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
                
                <div>
                  <label className="block text-sm font-medium mb-2">Technologies</label>
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add technology"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                      className="flex-1 p-2 border border-[var(--border-color)] rounded-lg"
                    />
                    <button onClick={addTechnology} className="btn-secondary">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.technologies.map((tech, index) => (
                      <span key={index} className="px-2 py-1 bg-[var(--secondary-color)] text-sm rounded border flex items-center space-x-1">
                        <span>{tech}</span>
                        <button onClick={() => removeTechnology(tech)} className="text-red-500">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button onClick={handleSave} className="btn-primary">Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('ProjectsManager component error:', error);
    return null;
  }
}