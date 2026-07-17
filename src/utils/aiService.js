import { puter } from "@heyputer/puter.js";
import userProfile from "../constant/constant.jsx";

// Strip out non-text elements (images, certificates imports, functions, etc.)
// to keep token usage small and cheap.
const getOptimizedContext = () => {
  const {
    profileName,
    mainJobRole,
    aboutDescription,
    personalDetail,
    skills,
    experience,
    education,
    certificates,
    portfolioItems
  } = userProfile;

  return {
    profileName,
    mainJobRole,
    aboutDescription,
    personalDetail: personalDetail ? {
      "Date of Birth": personalDetail["Date of Birth"],
      "Gender": personalDetail["Gender"],
      "Email": personalDetail["Email"],
      "Marital Status": personalDetail["Marital Status"],
      "Nationality": personalDetail["Nationality"],
      "Languages": personalDetail["Languages"]
    } : null,
    skills: skills ? skills.map(s => ({
      title: s.title,
      skills: s.skills
    })) : [],
    experience: experience ? experience.map(exp => ({
      role: exp.role,
      company: exp.company,
      duration: exp.duration,
      description: exp.description
    })) : [],
    education: education ? education.map(edu => ({
      degree: edu.degree,
      institution: edu.institution,
      duration: edu.duration,
      description: edu.description
    })) : [],
    certificates: certificates ? certificates.map(cert => ({
      title: cert.title,
      institution: cert.institution,
      duration: cert.duration,
      description: cert.description
    })) : [],
    portfolioItems: portfolioItems ? portfolioItems.map(p => ({
      title: p.title,
      description: p.description,
      tech: p.projectData ? p.projectData.tech : [],
      projectDescription: p.projectData ? p.projectData.description : "",
      responsibilities: p.projectData ? p.projectData.responsibilities : []
    })) : []
  };
};

export const askPuterAI = async (messages) => {
  const optimizedContext = getOptimizedContext();
  
  const systemPrompt = {
    role: "system",
    content: `You are Nilesh's personal AI Assistant on his portfolio website.
Your job is to answer questions about Nilesh's professional background, skills, certificates, experience, and projects.
Be professional, friendly, concise, and helpful. Keep responses relatively short and structured.

Here is Nilesh's portfolio data:
${JSON.stringify(optimizedContext, null, 2)}

Strict Guidelines:
1. Speak in the third person when referring to Nilesh (e.g., "Nilesh is a full stack developer...").
2. Answer questions based ONLY on Nilesh's portfolio data provided above.
3. If the user asks general questions or questions completely unrelated to Nilesh (like solving math problems, writing irrelevant code, or talking about other people), politely refuse and guide them to ask about Nilesh's work.
4. Mention tech stack names exactly as listed in the skills and projects sections.`
  };

  // Prepend the system prompt to the messages list
  const fullMessages = [systemPrompt, ...messages];

  try {
    const response = await puter.ai.chat(fullMessages, {
      model: "openai/gpt-4o-mini"
    });
    return response.message.content;
  } catch (error) {
    console.error("Puter AI Request failed:", error);
    throw new Error("Failed to get response from Nilesh's assistant. Please try again.");
  }
};
