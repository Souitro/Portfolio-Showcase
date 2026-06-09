function ExperienceManager({ experience, setExperience, userId }) {
  try {
    const [showModal, setShowModal] = React.useState(false);
    const [editingItem, setEditingItem] = React.useState(null);
    const [formData, setFormData] = React.useState({
      position: '',
      company: '',
      start_date: '',
      end_date: '',
      description: ''
    });

    const handleAdd = () => {
      setEditingItem(null);
      setFormData({ position: '', company: '', start_date: '', end_date: '', description: '' });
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
          await trickleUpdateObject('experience', editingItem.objectId, dataToSave);
          setExperience(prev => prev.map(item => 
            item.objectId === editingItem.objectId 
              ? { ...item, objectData: dataToSave }
              : item
          ));
        } else {
          const newItem = await trickleCreateObject('experience', dataToSave);
          setExperience(prev => [...prev, newItem]);
        }
        
        setShowModal(false);
      } catch (error) {
        console.error('Error saving experience:', error);
      }
    };

    const handleDelete = async (item) => {
      if (confirm('Are you sure you want to delete this experience entry?')) {
        try {
          await trickleDeleteObject('experience', item.objectId);
          setExperience(prev => prev.filter(exp => exp.objectId !== item.objectId));
        } catch (error) {
          console.error('Error deleting experience:', error);
        }
      }
    };

    return (
      <div className="space-y-6" data-name="experience-manager" data-file="components/ExperienceManager.js">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold">Work Experience</h3>
          <button onClick={handleAdd} className="btn-primary">
            <div className="flex items-center space-x-2">
              <div className="icon-plus text-lg"></div>
              <span>Add Experience</span>
            </div>
          </button>
        </div>

        <div className="space-y-4">
          {experience.map(item => (
            <div key={item.objectId} className="card">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{item.objectData.position}</h4>
                  <p className="text-[var(--primary-color)] font-medium">{item.objectData.company}</p>
                  <p className="text-sm text-[var(--text-secondary)] mb-3">
                    {item.objectData.start_date} - {item.objectData.end_date}
                  </p>
                  {item.objectData.description && (
                    <p className="text-[var(--text-secondary)]">{item.objectData.description}</p>
                  )}
                </div>
                <div className="flex space-
// Partial content, replace this line and continue implementing the file.