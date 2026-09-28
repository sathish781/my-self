import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

const doc = new PDFDocument({
  size: 'A4',
  margin: 36, // 0.5 inch margins
});

const outputPath = 'c:/Users/SK/OneDrive/Desktop/my__portfolio/frontend/public/Sathish_Kumar_S_Resume.pdf';
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Color Palette (Modern Executive Indigo / Slate Theme)
const COLOR_PRIMARY = '#312e81';   // Deep Indigo
const COLOR_SECONDARY = '#4338ca'; // Bright Indigo
const COLOR_TEXT = '#1e293b';      // Slate 800
const COLOR_MUTED = '#475569';     // Slate 600
const COLOR_LINE = '#cbd5e1';      // Slate 300

const pageWidth = doc.page.width - 72; // total width inside margins

// Header Section
doc
  .fillColor(COLOR_PRIMARY)
  .fontSize(22)
  .font('Helvetica-Bold')
  .text('SATHISH KUMAR S', { align: 'center' });

doc.moveDown(0.2);

doc
  .fillColor(COLOR_SECONDARY)
  .fontSize(12)
  .font('Helvetica-Bold')
  .text('Computer Science Student | Full Stack Developer', { align: 'center' });

doc.moveDown(0.3);

// Contact Row
doc
  .fillColor(COLOR_MUTED)
  .fontSize(9.5)
  .font('Helvetica')
  .text(
    'Coimbatore, Tamil Nadu, India  |  +91 6381533506  |  sathishkumar46506@gmail.com',
    { align: 'center' }
  );

doc
  .fillColor(COLOR_SECONDARY)
  .fontSize(9.5)
  .font('Helvetica')
  .text(
    'LinkedIn: linkedin.com/in/sathish-kumar-s-121522400  |  GitHub: github.com/sathish781',
    { align: 'center' }
  );

doc.moveDown(0.5);

// Helper function to draw section header with horizontal line
function drawSectionHeader(title) {
  const currentY = doc.y;
  doc
    .fillColor(COLOR_PRIMARY)
    .fontSize(11)
    .font('Helvetica-Bold')
    .text(title.toUpperCase(), 36, currentY);

  const lineY = doc.y + 2;
  doc
    .strokeColor(COLOR_SECONDARY)
    .lineWidth(1.2)
    .moveTo(36, lineY)
    .lineTo(doc.page.width - 36, lineY)
    .stroke();

  doc.y = lineY + 6;
}

// 1. CAREER OBJECTIVE
drawSectionHeader('Career Objective');
doc
  .fillColor(COLOR_TEXT)
  .fontSize(9.5)
  .font('Helvetica')
  .text(
    'Computer Science student and aspiring Full Stack Developer with hands-on experience in Java, Python, JavaScript, React.js, Node.js, Express.js, and MongoDB. Passionate about building practical applications, solving real-world problems, and learning modern technologies.',
    { align: 'justify', lineGap: 2 }
  );

doc.moveDown(0.6);

// 2. EDUCATION
drawSectionHeader('Education');

// Edu 1
doc
  .fillColor(COLOR_TEXT)
  .fontSize(10)
  .font('Helvetica-Bold')
  .text('B.E. Computer Science and Engineering', 36, doc.y, { continued: true })
  .font('Helvetica')
  .text(' | Sri Shakthi Institute of Engineering and Technology', { continued: false });

doc
  .fillColor(COLOR_MUTED)
  .fontSize(9)
  .text('2024 – 2028  |  CGPA: 7.69');

doc.moveDown(0.3);

// Edu 2
doc
  .fillColor(COLOR_TEXT)
  .fontSize(10)
  .font('Helvetica-Bold')
  .text('Higher Secondary (12th)', 36, doc.y, { continued: true })
  .font('Helvetica')
  .text(' — Namakkal Kongu Matric Higher Secondary School', { continued: false });

doc
  .fillColor(COLOR_MUTED)
  .fontSize(9)
  .text('2024  |  Percentage: 65.83%');

doc.moveDown(0.3);

// Edu 3
doc
  .fillColor(COLOR_TEXT)
  .fontSize(10)
  .font('Helvetica-Bold')
  .text('SSLC (10th)', 36, doc.y, { continued: true })
  .font('Helvetica')
  .text(' — Namakkal Kongu Matric Higher Secondary School', { continued: false });

doc
  .fillColor(COLOR_MUTED)
  .fontSize(9)
  .text('2022  |  Percentage: 55.4%');

doc.moveDown(0.6);

// 3. TECHNICAL SKILLS
drawSectionHeader('Technical Skills');

const skills = [
  { label: 'Languages', val: 'Java, Python, JavaScript' },
  { label: 'Frontend', val: 'HTML5, CSS3, React.js, Bootstrap' },
  { label: 'Backend', val: 'Node.js, Express.js, REST APIs' },
  { label: 'Databases', val: 'MongoDB, MongoDB Atlas, MySQL' },
  { label: 'Tools', val: 'Git, GitHub, VS Code, WebStorm, Postman' },
  { label: 'Concepts', val: 'OOP, DBMS, CRUD Operations, Responsive Web Design' },
];

skills.forEach((s) => {
  doc
    .fillColor(COLOR_PRIMARY)
    .fontSize(9.5)
    .font('Helvetica-Bold')
    .text(`•  ${s.label}: `, 36, doc.y, { continued: true })
    .fillColor(COLOR_TEXT)
    .font('Helvetica')
    .text(s.val);
  doc.moveDown(0.15);
});

doc.moveDown(0.4);

// 4. PROJECTS
drawSectionHeader('Projects');

const projects = [
  {
    title: 'Smart Traffic Finder | Full-Stack / AI & ML',
    tech: 'Python, Flask, JavaScript, MongoDB, OpenStreetMap, OSMnx, NetworkX, Leaflet',
    bullets: [
      'Smart route-finding system analyzing traffic, weather, road conditions, and route data.',
      'Provides route recommendations with interactive map visualization.'
    ]
  },
  {
    title: 'InfraSight AI | AI-Powered Full-Stack Application',
    tech: 'React.js, Node.js, Express.js, MongoDB, Gemini AI, GIS, GeoJSON',
    bullets: [
      'Analyzes urban infrastructure gaps using survey and geographic data.',
      'Provides interactive maps, infrastructure analysis, and AI-assisted insights.'
    ]
  },
  {
    title: 'Smart Book Finder & Exchange Platform | Mobile Application',
    tech: 'React Native, Expo, Node.js, Express.js, MongoDB Atlas',
    bullets: [
      'Platform for students to find, buy, sell, exchange, donate, and reserve books.'
    ]
  },
  {
    title: 'Online Hostel Booking System | Full-Stack Web Application',
    tech: 'HTML, CSS, JavaScript, Node.js, Express.js, MongoDB',
    bullets: [
      'Provides hostel management, room availability, student booking, and CRUD operations.'
    ]
  }
];

projects.forEach((proj) => {
  doc
    .fillColor(COLOR_PRIMARY)
    .fontSize(10)
    .font('Helvetica-Bold')
    .text(proj.title);

  doc
    .fillColor(COLOR_MUTED)
    .fontSize(8.5)
    .font('Helvetica-Oblique')
    .text(`Tech Stack: ${proj.tech}`);

  doc.moveDown(0.15);

  proj.bullets.forEach((b) => {
    doc
      .fillColor(COLOR_TEXT)
      .fontSize(9)
      .font('Helvetica')
      .text(`  • ${b}`, { lineGap: 1.5 });
  });

  doc.moveDown(0.35);
});

doc.moveDown(0.2);

// 5. CERTIFICATIONS
drawSectionHeader('Certifications');
doc
  .fillColor(COLOR_TEXT)
  .fontSize(9)
  .font('Helvetica')
  .text('• NPTEL – Programming in Java (2025)');
doc.text('• React.js (2026)');
doc.text('• Cloud Computing (2026)');

doc.moveDown(0.5);

// 6. HACKATHONS & ACHIEVEMENTS
drawSectionHeader('Hackathons & Achievements');
doc
  .fillColor(COLOR_TEXT)
  .fontSize(9)
  .font('Helvetica')
  .text('• Adobe University Hackathon – 2026');
doc.text('• JCT SDG Hackathon – 2026');
doc.text('• TENSOR’26 – 24 Hour National Level AI Hackathon – 2026');
doc.text('• QuizOff 2026 – AI Quiz');

doc.moveDown(0.5);

// 7. STRENGTHS & LANGUAGES
drawSectionHeader('Strengths & Languages');
doc
  .fillColor(COLOR_PRIMARY)
  .fontSize(9.5)
  .font('Helvetica-Bold')
  .text('• Strengths: ', 36, doc.y, { continued: true })
  .fillColor(COLOR_TEXT)
  .font('Helvetica')
  .text('Teamwork, Leadership, Problem Solving, Communication');

doc.moveDown(0.15);

doc
  .fillColor(COLOR_PRIMARY)
  .fontSize(9.5)
  .font('Helvetica-Bold')
  .text('• Languages: ', 36, doc.y, { continued: true })
  .fillColor(COLOR_TEXT)
  .font('Helvetica')
  .text('English, Tamil, Telugu');

doc.end();

stream.on('finish', () => {
  console.log('PDF generated successfully at:', outputPath);
});
