import { useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import './TemplateSelector.css';

// Import thumbnails (adjust paths/filenames as needed)
import modernThumb from './templates/templateImages/ModernTemplate.jpg';
import classicThumb from './templates/templateImages/ClassicTemplate.jpg';
import creativeThumb from './templates/templateImages/CreativeTemplate.jpg';

const templates = [
  { id: 'modern', name: 'Modern', component: ModernTemplate, thumb: modernThumb },
  { id: 'classic', name: 'Classic', component: ClassicTemplate, thumb: classicThumb },
  { id: 'creative', name: 'Creative', component: CreativeTemplate, thumb: creativeThumb }
];

function TemplateSelector({ data, onBack, backToWelcome }) {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    if (!selectedTemplate) return;
    setIsGenerating(true);
    try {
      const TemplateComponent = templates.find(t => t.id === selectedTemplate)?.component;
      if (!TemplateComponent) return;

      const blob = await pdf(<TemplateComponent data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'resume.pdf';
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('PDF generation failed', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="template-selector">
      <h2>Choose a Template</h2>
      <div className="template-grid">
        {templates.map(t => (
          <div
            key={t.id}
            className={`template-card ${selectedTemplate === t.id ? 'selected' : ''}`}
            onClick={() => setSelectedTemplate(t.id)}
          >
            <div className="template-preview">
              <img 
                src={t.thumb} 
                alt={`${t.name} template preview`}
                className="template-thumbnail"
              />
            </div>
            <p>{t.name}</p>
          </div>
        ))}
      </div>

      <div className="actions">
        <button onClick={onBack}>Back to Form</button>
        <button onClick={generatePDF} disabled={!selectedTemplate || isGenerating}>
          {isGenerating ? 'Generating...' : 'Download PDF'}
        </button>
        <button onClick={backToWelcome}>Welcome Page</button>
      </div>
<p className="footer">&copy; Zipho Innocent Lunika 2026</p>
    </div>
  );
}

export default TemplateSelector;