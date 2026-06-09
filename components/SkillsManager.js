function SkillsManager({ skills, setSkills, userId }) {
  try {
    const [showModal, setShowModal] = React.useState(false);
    const [editingItem, setEditingItem] = React.useState(null);
    const [formData, setFormData] = React.useState({
      skill_name: '',
      proficiency_level: 50,
      category: ''
    });

    const skillCategories = ['Programming', 'Design', 'Marketing', 'Management', 'Other'];

    const handleAdd = () => {
      setEditingItem(null);
      setFormData({ skill_name: '', proficiency_level: 50, category: '' });
      setShowModal(true);
    };

    const handleEdit = (item) => {
      setEditingItem(item);
      setFormData(item.objectData);
      setShowModal(true);
    };

    const handleSave = async () => {
      try {
        const dataToSave = { ...formData, user_id: userId };
        
        if (editingItem) {
          await trickleUpdateObject('skills', editingItem.objectId, dataToSave);
          setSkills(prev => prev.map(item => 
            item.objectId === editingItem.objectId 
              ? { ...item, objectData: dataToSave }
              : item
          ));
        } else {
          const newItem = await trickleCreateObject('skills', dataToSave);
          setSkills(prev => [...prev, newItem]);
        }
        
        setShowModal(false);
      } catch (error) {
        console.error('Error saving skill:', error);
      }
    };

    const handleDelete = async (item) => {
      if (confirm('Are you sure you want to delete this skill?')) {
        try {
          await trickleDeleteObject('skills', item.objectId);
          setSkills(prev => prev.filter(skill => skill.objectId !== item.objectId));
        } catch (error) {
          console.error('Error deleting skill:', error);
        }
      }
    };

    return (
      <div className="space-y-6" data-name="skills-manager" data-file="components/SkillsManager.js">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">Skills</h3>
          <button onClick={handleAdd} className="btn-primary">
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-lg"></div>
              <span>Add Skill</span>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map(item => (
            <div key={item.objectId} className="card">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold">{item.objectData.skill_name}</h4>
                  <p className="text-sm text-[var(--text-secondary)]">{item.objectData.category}</p>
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
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[var(--primary-color)] h-2 rounded-full" 
                  style={{width: `${item.objectData.proficiency_level}%`}}
                ></div>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">{item.objectData.proficiency_level}% proficiency</p>
            </div>
          ))}
          
          {skills.length === 0 && (
            <div className="col-span-2 text-center py-8 text-[var(--text-secondary)]">
              No skills added yet. Click "Add Skill" to get started.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold mb-4">
                {editingItem ? 'Edit Skill' : 'Add Skill'}
              </h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Skill Name"
                  value={formData.skill_name}
                  onChange={(e) => setFormData(prev => ({...prev, skill_name: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({...prev, category: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                >
                  <option value="">Select Category</option>
                  {skillCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Proficiency Level: {formData.proficiency_level}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.proficiency_level}
                    onChange={(e) => setFormData(prev => ({...prev, proficiency_level: parseInt(e.target.value)}))}
                    className="w-full"
                  />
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
    console.error('SkillsManager component error:', error);
    return null;
  }
}