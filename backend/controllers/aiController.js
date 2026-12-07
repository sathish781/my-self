/**
 * AI Controller - Sathish Portfolio Assistant
 * Handles conversational queries about Sathish's experience, skills, projects, and contact info.
 */

const portfolioKnowledge = {
  name: "Sathish Kumar S",
  title: "Full Stack Software Developer & B.E. CSE Student",
  location: "Coimbatore, Tamil Nadu, India",
  email: "sathishkumar46506@gmail.com",
  github: "https://github.com/sathish781",
  linkedin: "https://www.linkedin.com/in/sathish-kumar-s-121522400",
  education: {
    degree: "B.E. Computer Science & Engineering (2024 - 2028)",
    institution: "Sri Shakthi Institute of Engineering and Technology",
    cgpa: "7.69 / 10"
  },
  skills: [
    "React.js", "Node.js", "Express.js", "MongoDB", "Java", "Python",
    "JavaScript ES6+", "HTML5 & CSS3", "Bootstrap", "MySQL", "RESTful APIs",
    "Git & GitHub", "Postman", "OOP & Data Structures", "AI & ML Concepts"
  ],
  projects: [
    {
      title: "Smart Traffic Finder",
      category: "Full-Stack & AI/ML Solution",
      tech: ["Python", "Flask", "MongoDB", "Machine Learning", "Leaflet", "OSMnx", "NetworkX"],
      desc: "Analyzes real-time traffic, weather, road conditions to suggest optimal route planning."
    },
    {
      title: "Smart Book Finder & Exchange Platform",
      category: "Mobile & Full-Stack Application",
      tech: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB Atlas"],
      desc: "Student-focused platform to buy, sell, exchange, donate, and reserve academic books."
    },
    {
      title: "InfraSight AI",
      category: "AI Solution & GIS Analytics",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "GIS/Maps", "GeoJSON"],
      desc: "AI-powered urban infrastructure gap analysis platform using ward survey and spatial data."
    },
    {
      title: "Online Hostel Booking System",
      category: "Full-Stack Web Application",
      tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express.js", "MongoDB"],
      desc: "Web-based hostel room booking and management portal for students and administrators."
    }
  ],
  hackathons: [
    "TENSOR’26 – 24 Hour National AI Hackathon (SRMIST IEEE)",
    "Adobe University Hackathon 2026 (Unstop)",
    "JCT SDG Hackathon 2026",
    "QuizOff 2026 – India’s Biggest AI Quiz"
  ],
  certifications: [
    "Programming in Java (NPTEL)",
    "React.js Web Development Specialization",
    "Cloud Computing Fundamentals"
  ]
};

const handleChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid question or message.'
      });
    }

    const query = message.trim().toLowerCase();
    let reply = '';

    // Check Gemini API Key if user provided one in .env
    if (process.env.GEMINI_API_KEY) {
      try {
        const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
        const aiPrompt = `You are Sathish's AI Portfolio Assistant. Answer professionally and concisely based on Sathish's background:
Name: ${portfolioKnowledge.name}
Role: ${portfolioKnowledge.title}
Education: ${portfolioKnowledge.education.degree} at ${portfolioKnowledge.education.institution} (CGPA: ${portfolioKnowledge.education.cgpa})
Email: ${portfolioKnowledge.email}
Skills: ${portfolioKnowledge.skills.join(', ')}
Projects: ${portfolioKnowledge.projects.map(p => p.title + ' (' + p.tech.join(', ') + ')').join('; ')}
Hackathons: ${portfolioKnowledge.hackathons.join('; ')}

User question: "${message}"`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: aiPrompt }] }]
          })
        });

        const data = await response.json();
        if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
          reply = data.candidates[0].content.parts[0].text;
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, using intelligent rule engine:', geminiErr.message);
      }
    }

    // Contextual Intelligence Rule Engine Fallback
    if (!reply) {
      if (query.includes('project') || query.includes('work') || query.includes('build') || query.includes('app')) {
        reply = `🚀 **Sathish has built 4 key projects:**\n\n` +
          `1. **Smart Traffic Finder** (Python, Flask, ML, Leaflet) - Intelligent route recommendation analyzing real-time traffic and weather.\n` +
          `2. **Smart Book Finder & Exchange Platform** (React Native, Expo, Node, MongoDB) - Peer-to-peer student book exchange.\n` +
          `3. **InfraSight AI** (React, Express, Gemini AI, GIS) - Ward-level municipal infrastructure gap analysis.\n` +
          `4. **Online Hostel Booking System** (Full-Stack MERN) - Student room allocation and hostel management.`;
      } else if (query.includes('skill') || query.includes('stack') || query.includes('tech') || query.includes('language') || query.includes('java') || query.includes('react') || query.includes('python')) {
        reply = `⚡ **Sathish's Core Tech Stack:**\n\n` +
          `• **Languages:** Java (OOP, DSA), Python, JavaScript (ES6+)\n` +
          `• **Frontend:** React.js, HTML5, CSS3, Bootstrap, Responsive Design\n` +
          `• **Backend & DB:** Node.js, Express.js, REST APIs, MongoDB & Atlas, MySQL\n` +
          `• **Tools:** Git, GitHub, VS Code, Postman`;
      } else if (query.includes('education') || query.includes('college') || query.includes('cgpa') || query.includes('degree') || query.includes('study') || query.includes('student')) {
        reply = `🎓 **Academic Background:**\n\n` +
          `Sathish is currently pursuing his **B.E. in Computer Science & Engineering (2024–2028)** at **Sri Shakthi Institute of Engineering and Technology**, Coimbatore, holding a **7.69 / 10 CGPA**.`;
      } else if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('reach') || query.includes('linkedin') || query.includes('github')) {
        reply = `📬 **Get in touch with Sathish:**\n\n` +
          `• **Email:** [sathishkumar46506@gmail.com](mailto:sathishkumar46506@gmail.com)\n` +
          `• **LinkedIn:** [linkedin.com/in/sathish-kumar-s-121522400](https://www.linkedin.com/in/sathish-kumar-s-121522400)\n` +
          `• **GitHub:** [github.com/sathish781](https://github.com/sathish781)\n` +
          `• **Location:** Coimbatore, Tamil Nadu, India`;
      } else if (query.includes('hackathon') || query.includes('achievement') || query.includes('certification') || query.includes('award') || query.includes('nptel')) {
        reply = `🏆 **Certifications & Hackathons:**\n\n` +
          `• **TENSOR’26:** 24-Hour National AI Hackathon (SRMIST IEEE)\n` +
          `• **Adobe University Hackathon:** National level competition on Unstop\n` +
          `• **JCT SDG Hackathon 2026:** Sustainable AI solutions\n` +
          `• **Certifications:** NPTEL Programming in Java, React.js Specialization, Cloud Computing`;
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('who are you') || query.includes('sathish')) {
        reply = `👋 Hi there! I'm **Sathish's AI Portfolio Assistant**. I can answer questions about Sathish's software projects, tech skills, B.E. CSE education, hackathons, and contact options. How can I help you today?`;
      } else {
        reply = `Sathish Kumar S is a Full Stack Developer & B.E. Computer Science student passionate about building high-performance web platforms (React, Node.js, Express, MongoDB, Python, Java). You can ask me about his projects, technical skills, hackathons, or how to contact him!`;
      }
    }

    return res.status(200).json({
      success: true,
      reply,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in AI Chat Controller:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process AI chat request.'
    });
  }
};

module.exports = {
  handleChat
};
