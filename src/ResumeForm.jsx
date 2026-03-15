import { useState } from 'react';
import './ResumeForm.css';
function ResumeForm({ data, updateData, onSubmit, backToWelcome }) {
  // Local state for experience and education arrays to manage UI updates
  const [experience, setExperience] = useState(data.experience);
  const [education, setEducation] = useState(data.education);
  const [skillsInput, setSkillsInput] = useState(data.skills.join(', '));

  // Update parent when arrays change (you can also debounce or update on blur)
  const updateExperience = (newExp) => {
    setExperience(newExp);
    updateData({ experience: newExp });
  };

  const updateEducation = (newEdu) => {
    setEducation(newEdu);
    updateData({ education: newEdu });
  };

  const handleSkillsBlur = () => {
    const skillsArray = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    updateData({ skills: skillsArray });
  };

  // Experience handlers
  const addExperience = () => {
    updateExperience([...experience, { jobTitle: '', company: '', startDate: '', endDate: '', description: '' }]);
  };

  const removeExperience = (index) => {
    updateExperience(experience.filter((_, i) => i !== index));
  };

  const changeExperience = (index, field, value) => {
    const updated = experience.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    updateExperience(updated);
  };

  // Education handlers (similar)
  const addEducation = () => {
    updateEducation([...education, { degree: '', institution: '', graduationYear: '' }]);
  };

  const removeEducation = (index) => {
    updateEducation(education.filter((_, i) => i !== index));
  };

  const changeEducation = (index, field, value) => {
    const updated = education.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    updateEducation(updated);
  };

  // Personal info change handler
  const handlePersonalChange = (e) => {
    updateData({ [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ensure skills are updated before submitting
    handleSkillsBlur();
    onSubmit();
  };

  return (<>
    <form onSubmit={handleSubmit} className="resume-form">
      <h1>Enter Your Resume Details</h1>

      {/* Personal Information */}
      <section>
        <h2>Personal Information</h2>
        <label>
          First Name:
          <input type="text" name="firstName" value={data.firstName} onChange={handlePersonalChange} />
        </label>
        <label>
          Last Name:
          <input type="text" name="lastName" value={data.lastName} onChange={handlePersonalChange} />
        </label>
        <label>
          Email:
          <input type="email" name="email" value={data.email} onChange={handlePersonalChange} />
        </label>
        <label>
          Phone:
          <input type="tel" name="phone" value={data.phone} onChange={handlePersonalChange} />
        </label>
        <label>
          Professional Summary:
          <textarea name="summary" value={data.summary} onChange={handlePersonalChange}  />
        </label>
      </section>

      {/* Work Experience */}
      <section>
        <h2>Work Experience</h2>
        {experience.map((exp, idx) => (
          <div key={idx} className="experience-entry" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
            <label>
              Job Title:
              <input
                type="text"
                value={exp.jobTitle}
                onChange={(e) => changeExperience(idx, 'jobTitle', e.target.value)}
              />
            </label>
            <label>
              Company:
              <input
                type="text"
                value={exp.company}
                onChange={(e) => changeExperience(idx, 'company', e.target.value)}
              />
            </label>
            <label>
              Start Date:
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => changeExperience(idx, 'startDate', e.target.value)}
              />
            </label>
            <label>
              End Date:
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => changeExperience(idx, 'endDate', e.target.value)}
              />
            </label>
            <label>
              Description:
              <textarea
                value={exp.description}
                onChange={(e) => changeExperience(idx, 'description', e.target.value)}
              />
            </label>
            <button type="button" onClick={() => removeExperience(idx)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addExperience}>Add Experience</button>
      </section>

      {/* Education */}
      <section>
        <h2>Education</h2>
        {education.map((edu, idx) => (
          <div key={idx} className="education-entry" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
            <label>
              Degree:
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => changeEducation(idx, 'degree', e.target.value)}
              />
            </label>
            <label>
              Institution:
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => changeEducation(idx, 'institution', e.target.value)}
              />
            </label>
            <label>
              Graduation Year:
              <input
                type="text"
                value={edu.graduationYear}
                onChange={(e) => changeEducation(idx, 'graduationYear', e.target.value)}
              />
            </label>
            <button type="button" onClick={() => removeEducation(idx)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addEducation}>Add Education</button>
      </section>

      {/* Skills */}
      <section>
        <h2>Skills</h2>
        <label>
          Enter skills (comma separated):
          <input
            type="text"
            value={skillsInput}
            onChange={(e) => setSkillsInput(e.target.value)}
            onBlur={handleSkillsBlur}
            placeholder="e.g. JavaScript, React, Node.js"
          />
        </label>
        {data.skills.length > 0 && (
          <ul>
            {data.skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        )}
      </section>
      
      <button type="submit">Proceed to Template Selection</button>
     
    </form>
  <button className="back-button" onClick={backToWelcome}>Back to welcome</button>
<p className="footer">&copy; Zipho Innocent Lunika 2026</p>
</>
  );
}

export default ResumeForm;