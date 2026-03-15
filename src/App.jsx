import { useState } from 'react';
import ResumeForm from './ResumeForm';
import TemplateSelector from './TemplateSelector';  // ✅ must be uncommented
import WelcomePage from './WelcomePage'
function App() {
  const [page, setPage] = useState('Welcome');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    summary: '',
    experience: [],
    education: [],
    skills: []
  });

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

 const toWelcome = () => setPage('Welcome');
  const handleFormSubmit = () => setPage('templates');
  const handleBackToForm = () => setPage('form');

  return (
    <div>
      {page === 'Welcome'? <WelcomePage onStart = {() => setPage('form')} /> : page === 'form' ? (
        <ResumeForm
          data={formData}
          updateData={updateFormData}
          onSubmit={handleFormSubmit}
          backToWelcome = {toWelcome}
        />
      ) : (
       <div> <TemplateSelector
          data={formData}
          onBack={handleBackToForm}
backToWelcome = {toWelcome}
        />
   </div>
      )}
    </div>
  );
}

export default App;