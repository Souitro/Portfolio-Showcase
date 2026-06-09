function CertificationsManager({ certifications, setCertifications, userId }) {
  try {
    const [showModal, setShowModal] = React.useState(false);
    const [editingItem, setEditingItem] = React.useState(null);
    const [formData, setFormData] = React.useState({
      title: '',
      description: '',
      year_completed: '',
      year_expires: '',
      certificate_image: ''
    });

    const handleAdd = () => {
      setEditingItem(null);
      setFormData({ title: '', description: '', year_completed: '', year_expires: '', certificate_image: '' });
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
          await trickleUpdateObject('certifications', editingItem.objectId, dataToSave);
          setCertifications(prev => prev.map(item => 
            item.objectId === editingItem.objectId 
              ? { ...item, objectData: dataToSave }
              : item
          ));
        } else {
          const newItem = await trickleCreateObject('certifications', dataToSave);
          setCertifications(prev => [...prev, newItem]);
        }
        
        setShowModal(false);
      } catch (error) {
        console.error('Error saving certification:', error);
      }
    };

    const handleDelete = async (item) => {
      if (confirm('Are you sure you want to delete this certification?')) {
        try {
          await trickleDeleteObject('certifications', item.objectId);
          setCertifications(prev => prev.filter(cert => cert.objectId !== item.objectId));
        } catch (error) {
          console.error('Error deleting certification:', error);
        }
      }
    };

    return (
      <div className="space-y-6" data-name="certifications-manager" data-file="components/CertificationsManager.js">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">Certifications</h3>
          <button onClick={handleAdd} className="btn-primary">
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-lg"></div>
              <span>Add Certification</span>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map(item => (
            <div key={item.objectId} className="card">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold">{item.objectData.title}</h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">{item.objectData.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-[var(--text-secondary)]">
                    <span>Completed: {item.objectData.year_completed}</span>
                    {item.objectData.year_expires && (
                      <span>Expires: {item.objectData.year_expires}</span>
                    )}
                  </div>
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
              
              {item.objectData.certificate_image && (
                <img 
                  src={item.objectData.certificate_image} 
                  alt="Certificate" 
                  className="w-full h-32 object-cover rounded border"
                />
              )}
            </div>
          ))}
          
          {certifications.length === 0 && (
            <div className="col-span-2 text-center py-8 text-[var(--text-secondary)]">
              No certifications added yet. Click "Add Certification" to get started.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold mb-4">
                {editingItem ? 'Edit Certification' : 'Add Certification'}
              </h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Certificate Title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
                <textarea
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg h-20"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Year Completed"
                    value={formData.year_completed}
                    onChange={(e) => setFormData(prev => ({...prev, year_completed: e.target.value}))}
                    className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Year Expires (optional)"
                    value={formData.year_expires}
                    onChange={(e) => setFormData(prev => ({...prev, year_expires: e.target.value}))}
                    className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                  />
                </div>
                <input
                  type="url"
                  placeholder="Certificate Image URL (optional)"
                  value={formData.certificate_image}
                  onChange={(e) => setFormData(prev => ({...prev, certificate_image: e.target.value}))}
                  className="w-full p-3 border border-[var(--border-color)] rounded-lg"
                />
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
    console.error('CertificationsManager component error:', error);
    return null;
  }
}