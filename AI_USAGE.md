### 📁 File 2: `AI_USAGE.md` Create Karein

Ab usi tarah root folder me ek aur file banayein jiska naam rakhein **`AI_USAGE.md`**. Yeh file assignment ka ek mandatory hissa hai jo aapki code integrity ko show karti hai. Isme yeh content paste karein:

```markdown
# AI Usage & Prompt Pattern Library - PromptCraft

This document outlines how AI tools were ethically and productively utilized to design, develop, and debug the **PromptCraft** platform, adhering to InnoViast's submission guidelines.

## 🤖 AI Tools Used
* **Gemini / ChatGPT**: Used for UI structure ideation, clean component layout drafting, and debugging Vite compilation errors.

## 🎯 Prompt Patterns Followed

### 1. System Persona Prompt Pattern
* **Context**: Used to draft the initial React component state and structural input mapping.
* **Prompt**: 
  > "Act as a Senior React Developer. Design a clean, single-file React component using Vite for a Prompt Builder application. The app must dynamically compile inputs into a structured markdown output."

### 2. Error Resolution Pattern (Debugging)
* **Context**: Used to debug the JSX parser error caused by using `->` inside HTML labels.
* **Prompt**:
  > "I am getting a parse error in Vite: `Unexpected token. Did you mean {'>'} or &gt;?` for a label containing 'Input -> Output'. How do I safely escape this in React JSX?"

### 3. Local Storage Management Pattern
* **Context**: Used to model the state persistence flow for saving and loading templates.
* **Prompt**:
  > "Provide a React clean-code snippet to load initial state templates from Local Storage on component mount, fallback to default objects if empty, and write state updates back to Local Storage."