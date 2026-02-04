function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-green-600">
            Welcome, Dilip 👋
          </h1>
          <p className="text-gray-600">
            Frontend / React Developer | UI Engineer
          </p>
        </div>

        <button
          onClick={onLogout}
          className="mt-4 md:mt-0 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Resume Card */}
      <div className="bg-white max-w-4xl mx-auto rounded-xl shadow-lg p-6 space-y-6">

        {/* Contact */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Contact Information
          </h2>
          <p className="text-gray-700">📞 +91 9022504359</p>
          <p className="text-gray-700">📧 nandiwaledilip@gmail.com</p>
          <p className="text-gray-700">🔗 linkedin.com/in/dilipnandiwale</p>
        </section>

        <hr />

        {/* Summary */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Frontend-focused Software Engineer with hands-on experience in building
            responsive, user-centric web applications using React.js, JavaScript
            (ES6+), HTML, and CSS. Skilled in component-driven development, REST API
            integration, and performance-focused UI optimization.
          </p>
        </section>

        <hr />

        {/* Skills */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Technical Skills
          </h2>
          <ul className="list-disc list-inside text-gray-700 grid grid-cols-1 md:grid-cols-2 gap-1">
            <li>React.js, JavaScript (ES6+)</li>
            <li>HTML5, CSS3</li>
            <li>Tailwind CSS, Bootstrap</li>
            <li>Responsive & Cross-Browser Design</li>
            <li>Hooks, Props, Reusable Components</li>
            <li>REST API Integration</li>
            <li>Git, GitHub, VS Code</li>
            <li>Agile & Scrum</li>
          </ul>
        </section>

        <hr />

        {/* Experience */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Professional Experience
          </h2>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-800">
              Freelance Frontend / React Developer
            </h3>
            <p className="text-sm text-gray-600">
              Interlogistics Automation Technologies Pvt. Ltd. (Jun 2025 – Dec 2025)
            </p>
            <ul className="list-disc list-inside text-gray-700 mt-2">
              <li>Developed reusable React components for production applications</li>
              <li>Implemented responsive UI using Tailwind CSS & Bootstrap</li>
              <li>Integrated REST APIs and handled async data flows</li>
              <li>Improved UI performance and cross-device compatibility</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">
              Software Developer Intern
            </h3>
            <p className="text-sm text-gray-600">
              Insta ICT Solutions Pvt. Ltd. (Jan 2025 – Apr 2025)
            </p>
            <ul className="list-disc list-inside text-gray-700 mt-2">
              <li>Worked on frontend development and UI bug fixes</li>
              <li>Supported feature enhancements and testing</li>
              <li>Participated in Agile sprints and stand-ups</li>
            </ul>
          </div>
        </section>

        <hr />

        {/* Projects */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Projects
          </h2>
          <p className="text-gray-700 font-medium">
            Heart Disease Prediction System (Frontend Web App)
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-1">
            <li>Built responsive UI for ML-based healthcare app</li>
            <li>Integrated backend APIs for real-time results</li>
            <li>Focused on accessibility and clarity</li>
          </ul>
          <p className="text-blue-600 mt-1">
            Live Demo: heartsathi.online
          </p>
        </section>

        <hr />

        {/* Education */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Education
          </h2>
          <p className="text-gray-700">
            B.Tech in Computer Engineering – PAH Solapur University
          </p>
          <p className="text-gray-600">
            CGPA: 9.38
          </p>
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
