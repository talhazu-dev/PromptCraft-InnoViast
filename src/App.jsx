import React, { useState, useEffect } from 'react'

function App() {
  // Input fields state
  const [promptForm, setPromptForm] = useState({
    role: '',
    task: '',
    context: '',
    constraints: '',
    examples: '',
    outputFormat: '',
    tone: 'Professional',
    successCriteria: '',
    negativeInstructions: ''
  });

  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [savedPrompts, setSavedPrompts] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  // Load saved prompts from LocalStorage on mount
  useEffect(() => {
    const templates = localStorage.getItem('promptcraft_templates');
    if (templates) {
      setSavedPrompts(JSON.parse(templates));
    } else {
      // 5 Default High-Quality Examples for Assignment Quality Bar
      const defaultTemplates = [
        {
          title: "React Developer Expert",
          role: "Senior React & Vite Developer",
          task: "Create a reusable and highly optimized clean pricing card component.",
          context: "Building a SaaS landing page using React and Tailwind CSS.",
          constraints: "Do not use external icon libraries. Keep it fully responsive.",
          examples: "Input: 'Basic Plan', Output: React functional component with clean prop-types.",
          outputFormat: "JSX Code Block only with CSS-in-JS or inline styling.",
          tone: "Technical & Concise",
          successCriteria: "Component must render without errors and look modern.",
          negativeInstructions: "Avoid using Class components or outdated React lifecycles."
        },
        {
          title: "SEO Article Writer",
          role: "SEO Content strategist and copywriter",
          task: "Write a high-ranking blog post introduction about AI Automation.",
          context: "Targeting small business owners looking to save time using n8n.",
          constraints: "Must include primary keyword 'n8n workflow automation' in first 100 words.",
          examples: "Intro hook example: 'Are you drowning in copy-paste tasks?...'",
          outputFormat: "Markdown with bold key concepts.",
          tone: "Engaging and Persuasive",
          successCriteria: "Flesch-Kincaid readability score should be easy to read.",
          negativeInstructions: "Do not use generic jargon like 'In today's fast-paced digital world...'"
        }
      ];
      setSavedPrompts(defaultTemplates);
      localStorage.setItem('promptcraft_templates', JSON.stringify(defaultTemplates));
    }
  }, []);

  const handleChange = (e) => {
    setPromptForm({ ...promptForm, [e.target.name]: e.target.value });
  };

  // Generate Structured Prompt
  const handleGenerate = (e) => {
    e.preventDefault();
    const formattedPrompt = `
[ROLE]
${promptForm.role || 'Act as an expert assistant.'}

[TASK / GOAL]
${promptForm.task || 'Perform the user requested task.'}

[CONTEXT]
${promptForm.context || 'Not specified.'}

[CONSTRAINTS & LIMITATIONS]
${promptForm.constraints || 'Follow general best practices.'}

[EXAMPLES / FEW-SHOT LEARNING]
${promptForm.examples || 'None provided.'}

[OUTPUT FORMAT]
${promptForm.outputFormat || 'Structured text.'}

[TONE & STYLE]
${promptForm.tone}

[SUCCESS CRITERIA]
${promptForm.successCriteria || 'Accurate and complete output.'}

[NEGATIVE INSTRUCTIONS (WHAT NOT TO DO)]
${promptForm.negativeInstructions || 'Avoid fluff and hallucinations.'}
    `.trim();

    setGeneratedPrompt(formattedPrompt);
  };

  // Save Prompt to LocalStorage
  const handleSavePrompt = () => {
    if (!generatedPrompt) return alert('Please generate a prompt first!');
    const title = prompt("Enter a title to save this prompt template:");
    if (!title) return;

    const newPrompt = { ...promptForm, title };
    const updated = [...savedPrompts, newPrompt];
    setSavedPrompts(updated);
    localStorage.setItem('promptcraft_templates', JSON.stringify(updated));
    alert('Prompt Template Saved Successfully!');
  };

  // Load a Saved Prompt into the Form
  const handleLoadPrompt = (index) => {
    const selected = savedPrompts[index];
    setPromptForm(selected);
    setEditingIndex(index);
    alert(`Loaded: ${selected.title}. Click "Generate Structured Prompt" to see output!`);
  };

  // Delete a Saved Prompt
  const handleDeletePrompt = (index, e) => {
    e.stopPropagation();
    const updated = savedPrompts.filter((_, i) => i !== index);
    setSavedPrompts(updated);
    localStorage.setItem('promptcraft_templates', JSON.stringify(updated));
  };

  // Copy to Clipboard
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    alert('Prompt copied to clipboard! You can now paste it into ChatGPT/Claude.');
  };

  return (
    <div style={{ 
      fontFamily: '"Segoe UI", Roboto, sans-serif', 
      backgroundColor: '#0b0f19', 
      color: '#ffffff',
      minHeight: '100vh',
      padding: '20px'
    }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto 40px auto', borderBottom: '1px solid #1e293b', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0, color: '#38bdf8', fontSize: '2rem', fontWeight: 'bold' }}>PromptCraft</h1>
       <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>InnoViast AI Solutions Engineering</p>        </div>
        <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
          ⭐ Live Dev Preview
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* Left Side: Form Builder & Saved Templates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Saved Templates Box */}
          <div style={{ backgroundColor: '#111827', padding: '20px', borderRadius: '12px', border: '1px solid #1e293b' }}>
            <h3 style={{ marginTop: 0, color: '#818cf8', display: 'flex', justifyContent: 'space-between' }}>
              📁 Saved Prompt Templates
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>({savedPrompts.length} Saved)</span>
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', maxHeight: '150px', overflowY: 'auto', paddingRight: '5px' }}>
              {savedPrompts.map((prompt, index) => (
                <div 
                  key={index} 
                  onClick={() => handleLoadPrompt(index)}
                  style={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151', 
                    borderRadius: '6px', 
                    padding: '8px 12px', 
                    cursor: 'pointer', 
                    fontSize: '0.85rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px',
                    transition: '0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#38bdf8'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#374151'}
                >
                  <span>📝 {prompt.title}</span>
                  <button 
                    onClick={(e) => handleDeletePrompt(index, e)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleGenerate} style={{ backgroundColor: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.4rem', color: '#38bdf8' }}>Construct Your AI Prompt</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Role (Who is the AI?)</label>
                <input type="text" name="role" value={promptForm.role} onChange={handleChange} placeholder="e.g. Expert Python Developer" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Tone & Style</label>
                <select name="tone" value={promptForm.tone} onChange={handleChange} style={inputStyle}>
                  <option value="Professional & Formal">Professional & Formal</option>
                  <option value="Technical & Concise">Technical & Concise</option>
                  <option value="Creative & Engaging">Creative & Engaging</option>
                  <option value="Casual & Friendly">Casual & Friendly</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Task / Goal (What must AI do?)</label>
              <textarea name="task" required value={promptForm.task} onChange={handleChange} rows="2" placeholder="e.g. Write a script to clean a CSV file and remove duplicate emails." style={textareaStyle}></textarea>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Context (Background details)</label>
              <textarea name="context" value={promptForm.context} onChange={handleChange} rows="2" placeholder="e.g. This is for an automated CRM lead cleaning pipeline." style={textareaStyle}></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Constraints / Rules</label>
                <input type="text" name="constraints" value={promptForm.constraints} onChange={handleChange} placeholder="e.g. Use pandas library only" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Output Format</label>
                <input type="text" name="outputFormat" value={promptForm.outputFormat} onChange={handleChange} placeholder="e.g. Executable Python script in markdown block" style={inputStyle} />
              </div>
            </div>

            <div>
<label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Few-Shot Examples (Input {"->"} Output examples)</label>              <textarea name="examples" value={promptForm.examples} onChange={handleChange} rows="2" placeholder="e.g. Input: test@test.com, Output: test@test.com (Valid)" style={textareaStyle}></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Success Criteria</label>
                <input type="text" name="successCriteria" value={promptForm.successCriteria} onChange={handleChange} placeholder="e.g. Code must run without syntax errors" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '5px' }}>Negative Instructions</label>
                <input type="text" name="negativeInstructions" value={promptForm.negativeInstructions} onChange={handleChange} placeholder="e.g. Do not use loops if vectorization is possible" style={inputStyle} />
              </div>
            </div>

            <button type="submit" style={{ backgroundColor: '#38bdf8', color: '#0b0f19', border: 'none', padding: '12px', fontSize: '1rem', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', marginTop: '10px' }}>
              ⚡ Generate Structured Prompt
            </button>
          </form>
        </div>

        {/* Right Side: Output Generator Screen */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ backgroundColor: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ margin: 0, fontSize: '1.4rem', color: '#818cf8' }}>✨ Live Structured Prompt Output</h2>
              {generatedPrompt && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={handleSavePrompt} style={{ backgroundColor: '#1e293b', color: '#818cf8', border: '1px solid #818cf8', padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
                    💾 Save Template
                  </button>
                  <button onClick={handleCopyToClipboard} style={{ backgroundColor: '#38bdf8', color: '#0b0f19', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
                    📋 Copy Prompt
                  </button>
                </div>
              )}
            </div>

            {generatedPrompt ? (
              <textarea 
                readOnly 
                value={generatedPrompt} 
                style={{ 
                  width: '95%', 
                  flexGrow: 1, 
                  backgroundColor: '#0b0f19', 
                  color: '#10b981', 
                  border: '1px solid #1e293b', 
                  borderRadius: '8px', 
                  padding: '20px', 
                  fontFamily: 'monospace', 
                  fontSize: '0.95rem', 
                  lineHeight: '1.6', 
                  resize: 'none', 
                  outline: 'none' 
                }} 
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexGrow: 1, color: '#64748b', border: '2px dashed #1e293b', borderRadius: '8px' }}>
                <span style={{ fontSize: '3rem', marginBottom: '10px' }}>🔮</span>
                <p style={{ margin: 0 }}>Fill in the parameters on the left and click</p>
                <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#38bdf8' }}>"Generate Structured Prompt"</p>
              </div>
            )}
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', borderTop: '1px solid #1e293b', fontSize: '0.85rem', marginTop: '60px' }}>
        © {new Date().getFullYear()} PromptCraft-InnoViast. Built for AI Solutions Engineering Track.
      </footer>
    </div>
  )
}

// Inline styles for cleaner code
const inputStyle = {
  width: '90%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #374151',
  backgroundColor: '#0b0f19',
  color: '#fff',
  outline: 'none',
  fontSize: '0.9rem'
};

const textareaStyle = {
  width: '95%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #374151',
  backgroundColor: '#0b0f19',
  color: '#fff',
  outline: 'none',
  fontSize: '0.9rem',
  resize: 'none'
};

export default App