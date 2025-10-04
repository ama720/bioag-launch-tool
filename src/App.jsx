import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, AlertCircle, Download } from 'lucide-react';

const BioAgLaunchTool = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showReport, setShowReport] = useState(false);
  const [contactInfo, setContactInfo] = useState({ name: '', email: '', company: '' });

  const sections = [
    {
      id: 'regulatory',
      title: 'Regulatory Readiness',
      questions: [
        { id: 'reg1', text: 'Do you have registration dossiers completed for target markets?', weight: 10 },
        { id: 'reg2', text: 'Have you submitted applications to regulatory authorities?', weight: 8 },
        { id: 'reg3', text: 'Do you have efficacy data meeting local requirements?', weight: 9 },
        { id: 'reg4', text: 'Are product labels approved and compliant?', weight: 7 },
      ]
    },
    {
      id: 'commercial',
      title: 'Commercial Infrastructure',
      questions: [
        { id: 'comm1', text: 'Do you have distribution agreements in place?', weight: 9 },
        { id: 'comm2', text: 'Is your sales team trained on the product?', weight: 7 },
        { id: 'comm3', text: 'Do you have pricing strategy validated with distributors?', weight: 8 },
        { id: 'comm4', text: 'Are marketing materials (brochures, digital) ready?', weight: 6 },
      ]
    },
    {
      id: 'technical',
      title: 'Technical & Supply Chain',
      questions: [
        { id: 'tech1', text: 'Is product stability validated for target climate conditions?', weight: 9 },
        { id: 'tech2', text: 'Do you have manufacturing capacity for launch volume?', weight: 10 },
        { id: 'tech3', text: 'Are application protocols documented and tested?', weight: 7 },
        { id: 'tech4', text: 'Is quality control system established?', weight: 8 },
      ]
    },
    {
      id: 'market',
      title: 'Market Strategy',
      questions: [
        { id: 'mkt1', text: 'Have you completed competitive positioning analysis?', weight: 7 },
        { id: 'mkt2', text: 'Do you understand target grower segments and their needs?', weight: 8 },
        { id: 'mkt3', text: 'Have you identified key opinion leaders/early adopters?', weight: 6 },
        { id: 'mkt4', text: 'Is your value proposition validated with potential customers?', weight: 9 },
      ]
    },
    {
      id: 'support',
      title: 'Customer Support Systems',
      questions: [
        { id: 'sup1', text: 'Do you have agronomic support team in place?', weight: 8 },
        { id: 'sup2', text: 'Are technical support channels established (hotline, email)?', weight: 6 },
        { id: 'sup3', text: 'Do you have demonstration trial sites planned?', weight: 7 },
        { id: 'sup4', text: 'Is feedback collection system ready for launch?', weight: 5 },
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const calculateScores = () => {
    const sectionScores = sections.map(section => {
      const sectionAnswers = section.questions.map(q => ({
        ...q,
        answer: answers[q.id] || 0
      }));
      
      const totalWeight = section.questions.reduce((sum, q) => sum + q.weight, 0);
      const earnedPoints = sectionAnswers.reduce((sum, q) => sum + (q.answer * q.weight / 3), 0);
      const score = (earnedPoints / totalWeight) * 100;
      
      return {
        title: section.title,
        score: Math.round(score),
        questions: sectionAnswers
      };
    });

    const overallScore = Math.round(
      sectionScores.reduce((sum, s) => sum + s.score, 0) / sectionScores.length
    );

    return { sectionScores, overallScore };
  };

  const currentQuestions = sections[currentSection]?.questions || [];
  const isLastSection = currentSection === sections.length - 1;
  const allAnswered = currentQuestions.every(q => answers[q.id] !== undefined);

  const ScoreGauge = ({ score, size = 'large' }) => {
    const radius = size === 'large' ? 70 : 40;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    
    let color = '#ef4444';
    if (score >= 80) color = '#22c55e';
    else if (score >= 60) color = '#eab308';

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size === 'large' ? 180 : 100} height={size === 'large' ? 180 : 100}>
          <circle
            cx={size === 'large' ? 90 : 50}
            cy={size === 'large' ? 90 : 50}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={size === 'large' ? 12 : 8}
          />
          <circle
            cx={size === 'large' ? 90 : 50}
            cy={size === 'large' ? 90 : 50}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={size === 'large' ? 12 : 8}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size === 'large' ? 90 : 50} ${size === 'large' ? 90 : 50})`}
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="absolute text-center">
          <div className={`font-bold ${size === 'large' ? 'text-3xl' : 'text-lg'}`}>{score}</div>
          <div className={`text-gray-500 ${size === 'large' ? 'text-sm' : 'text-xs'}`}>/ 100</div>
        </div>
      </div>
    );
  };

  const Report = () => {
    const { sectionScores, overallScore } = calculateScores();
    
    return (
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Launch Readiness Report</h1>
            <p className="text-gray-600">{contactInfo.company || 'Your Company'}</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">Overall Readiness Score</h2>
              <ScoreGauge score={overallScore} />
              <div className="mt-4">
                {overallScore >= 80 && (
                  <div className="flex items-center justify-center text-green-600">
                    <CheckCircle className="mr-2" size={20} />
                    <span className="font-semibold">Ready to Launch</span>
                  </div>
                )}
                {overallScore >= 60 && overallScore < 80 && (
                  <div className="flex items-center justify-center text-yellow-600">
                    <AlertCircle className="mr-2" size={20} />
                    <span className="font-semibold">Almost Ready - Address Key Gaps</span>
                  </div>
                )}
                {overallScore < 60 && (
                  <div className="flex items-center justify-center text-red-600">
                    <AlertCircle className="mr-2" size={20} />
                    <span className="font-semibold">Significant Gaps - Strategic Planning Needed</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="border-t pt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Readiness by Dimension</h2>
            <div className="space-y-6">
              {sectionScores.map((section, idx) => (
                <div key={idx} className="border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-700">{section.title}</h3>
                    <ScoreGauge score={section.score} size="small" />
                  </div>
                  
                  <div className="space-y-2">
                    {section.questions.map((q, qIdx) => (
                      <div key={qIdx} className="flex items-start text-sm">
                        <div className="mr-2 mt-1">
                          {q.answer === 3 && <CheckCircle size={16} className="text-green-500" />}
                          {q.answer === 2 && <AlertCircle size={16} className="text-yellow-500" />}
                          {(q.answer === 1 || q.answer === 0) && <AlertCircle size={16} className="text-red-500" />}
                        </div>
                        <span className={q.answer < 2 ? 'text-gray-600' : 'text-gray-500'}>
                          {q.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {section.score < 70 && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded border border-yellow-200">
                      <p className="text-sm text-yellow-800">
                        <strong>Priority Gap:</strong> This dimension needs attention before launch.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Next Steps</h3>
            <p className="text-blue-800 mb-4">
              Want a detailed action plan to address these gaps? Schedule a consultation to get:
            </p>
            <ul className="space-y-2 text-blue-800 text-sm">
              <li>• Prioritized roadmap with timelines</li>
              <li>• Resource allocation recommendations</li>
              <li>• Risk mitigation strategies</li>
              <li>• Market-specific launch guidance</li>
            </ul>
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (showReport) {
    return <Report />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">BioAg Launch Readiness Assessment</h1>
            <p className="text-gray-600">Evaluate your biological product's market readiness across 5 critical dimensions</p>
          </div>

          {currentSection === -1 ? (
            <div>
              <h2 className="text-xl font-semibold mb-4">Get Your Free Assessment Report</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 border rounded-lg"
                  value={contactInfo.name}
                  onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 border rounded-lg"
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full p-3 border rounded-lg"
                  value={contactInfo.company}
                  onChange={(e) => setContactInfo({...contactInfo, company: e.target.value})}
                />
                <button
                  onClick={() => setCurrentSection(0)}
                  disabled={!contactInfo.name || !contactInfo.email}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                >
                  Start Assessment
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    Section {currentSection + 1} of {sections.length}
                  </span>
                  <span className="text-sm text-gray-500">
                    {Object.keys(answers).length} / {sections.reduce((sum, s) => sum + s.questions.length, 0)} answered
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-6">{sections[currentSection].title}</h2>

              <div className="space-y-6">
                {currentQuestions.map((question) => (
                  <div key={question.id} className="border-b pb-6">
                    <p className="text-gray-700 mb-3 font-medium">{question.text}</p>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { value: 0, label: 'Not Started' },
                        { value: 1, label: 'In Progress' },
                        { value: 2, label: 'Nearly Complete' },
                        { value: 3, label: 'Complete' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleAnswer(question.id, option.value)}
                          className={`p-3 rounded-lg border-2 transition text-sm ${
                            answers[question.id] === option.value
                              ? 'border-green-600 bg-green-50 text-green-700 font-semibold'
                              : 'border-gray-200 hover:border-green-300'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentSection(Math.max(-1, currentSection - 1))}
                  className="flex items-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <ChevronLeft size={20} className="mr-1" />
                  Back
                </button>
                
                {isLastSection ? (
                  <button
                    onClick={() => setShowReport(true)}
                    disabled={!allAnswered}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                  >
                    View Report
                    <CheckCircle size={20} className="ml-2" />
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentSection(currentSection + 1)}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Next Section
                    <ChevronRight size={20} className="ml-1" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BioAgLaunchTool;