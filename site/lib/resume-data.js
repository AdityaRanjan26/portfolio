// Structured résumé data (the on-screen CV and the About Me window).
// Only facts Aditya Ranjan has given. Anything missing is marked TODO, never guessed.
// Deliberately excluded: phone number (it lives only in the downloadable PDF).
// Email, LinkedIn and GitHub are NOT stored here: apps read them from ctx.site settings
// (contactEmail, linkedin, github) so the admin panel stays the single source for contact details.

export const resume = {
  name: 'Aditya Ranjan',
  nickname: '',
  tagline: 'AI/ML Engineer & Builder | RAG and LLM systems | Applied ML',
  location: 'Bhubaneswar, Odisha, India',

  summary:
    'I build AI systems that ship. Third-year B.Tech CSE (AI/ML) student at SOA University (ITER), Bhubaneswar, ' +
    'with a CGPA of 9.24/10. Built an air-gapped RAG/LLM system during an ML internship at Central Coalfields Limited, ' +
    'and works across the stack on hackathon teams: models, scoring logic and the frontend people actually use. ' +
    'From Ranchi. Open to AI/ML internships in ML, NLP, LLM pipelines and applied AI.',

  // the numbers a reader should leave with (a strip under the summary)
  stats: [
    { n: '9.24', l: 'CGPA out of 10' },
    { n: 'Top 10', l: 'of 450+ teams, SOA IDEATHON 2026' },
    { n: 'Top 20', l: 'Wells Fargo Code"IT"On 2026' },
    { n: '58.77%', l: 'directional accuracy, LNN research' },
  ],

  experience: [
    {
      title: 'ML Intern',
      org: 'Central Coalfields Limited (Coal India PSU)',
      location: '', // TODO: internship location (not provided)
      dates: '15 Jun 2026 - 30 Jul 2026',
      note: 'Six weeks. Completed.',
      bullets: [
        'Built an air-gapped RAG/LLM system that helps teams find safety and compliance information in regulatory documents.',
        'Runs entirely on local LLMs: zero external API calls, and no data leaves the network.',
        'Python · RAG · LLMs · NLP · Air-gapped systems',
      ],
    },
  ],

  // résumé section "Projects"
  projects: [
    {
      title: 'Temporal Risk Radar',
      org: 'Team T19 · Wells Fargo Code"IT"On Hackathon 2026',
      location: 'Team project',
      dates: '5 - 6 Dec 2026',
      bullets: [
        '"We catch the whisper before it\'s a fire." Detects risk signals that develop over time (temporal emergence).',
        'Hybrid system: a knowledge graph, deterministic temporal scoring and an LLM explainer.',
        'Top 20 and the interview round. My part: the frontend, plus logic design and the ML side.',
      ],
    },
    {
      title: 'Avaran',
      org: 'SOA IDEATHON 2026 · Top 10 of 450+ teams, runner-up (INR 5,000)',
      location: 'Team project',
      dates: 'Sep 2026',
      bullets: [
        'A fraud-risk engine that detects coercion before a money transfer, scoring each payment low, medium or high risk.',
        'Low goes through a UPI app picker; medium warns but allows; high warns and asks a trusted contact to approve.',
        'Learns a user\'s payment pattern over time; a passbook PDF upload trains the model instantly, so it works from day one.',
        'My part: the frontend, plus the ML (initial stage and model training).',
      ],
    },
    {
      title: 'LNN Stock Prediction',
      org: 'Solo research',
      location: 'PyTorch',
      dates: 'Mar 2026',
      bullets: [
        'Liquid Neural Network: LTC cells with NCP wiring, a CNN feature extractor and multi-head attention.',
        '47 features chosen by mutual information, 45 Indonesian (IDX) stocks, 7 years of data, 3-seed ensemble.',
        '58.77% directional accuracy, outperforming LSTM and Transformer baselines (p < 0.05).',
      ],
    },
    {
      title: 'Juvo',
      org: 'HackEnigma@ITER · Top 50',
      location: 'Team project',
      dates: 'Sep 2025',
      bullets: [
        'AI mental wellness platform with multimodal (text and voice) insights and n8n webhook crisis alerts.',
        'Next.js · Firebase · Genkit',
      ],
    },
  ],

  // credentials and achievements, one line each
  credentials: [
    'Amazon ML Summer School 2026: completed (Jul - Aug 2026)',
    'Wells Fargo Code"IT"On Hackathon 2026: Top 20',
    'SOA IDEATHON 2026: Top 10 of 450+ teams, runner-up',
    'HackEnigma@ITER (Sep 2025): Top 50',
    'HackOdisha 5.0 (Aug 2025): state level',
    'IBM "Getting Started with AI" (Mar 2026)',
    'Apna College Prime AIML Track (Nov 2025 onward)',
  ],

  education: [
    {
      title: 'B.Tech, Computer Science and Engineering (AI/ML)',
      org: 'SOA University (ITER)',
      location: 'Bhubaneswar, Odisha',
      dates: 'Expected Aug 2028',
      note: 'Third year. CGPA 9.24/10.',
    },
  ],

  skills: [
    { label: 'Languages', items: ['Python (advanced)', 'Java', 'JavaScript/TypeScript', 'SQL/MySQL', 'DSA and competitive programming'] },
    { label: 'AI/ML', items: ['PyTorch', 'RAG', 'LLMs (local via Ollama and hosted APIs)', 'NLP and Transformers', 'time-series forecasting', 'liquid neural networks', 'anomaly detection', 'knowledge graphs'] },
    { label: 'Build', items: ['Next.js', 'React', 'Tailwind', 'FastAPI', 'Firebase', 'n8n', 'REST APIs'] },
    { label: 'Tools', items: ['Git/GitHub', 'Colab', 'Pandas', 'NumPy'] },
    { label: 'Spoken', items: ['English', 'Hindi'] },
  ],
  // kept for older callers
  tools: ['Git/GitHub', 'Colab', 'Pandas', 'NumPy'],
  languages: ['English', 'Hindi'],
  interests: [],

  // Short highlight cards (About Me window)
  highlights: [
    { key: 'intern', title: 'ML Intern, Central Coalfields Limited', text: 'Built an air-gapped RAG/LLM system on local models, with no data leaving the network. Jun - Jul 2026.' },
    { key: 'trophy', title: 'Top 10 of 450+, SOA IDEATHON 2026', text: 'Avaran, a fraud-risk engine that spots coercion before a transfer. Runner-up prize.' },
    { key: 'radar', title: 'Top 20, Wells Fargo Code"IT"On 2026', text: 'Temporal Risk Radar: knowledge graph, temporal scoring and an LLM explainer.' },
    { key: 'research', title: 'Solo research: Liquid Neural Networks', text: '58.77% directional accuracy on 45 IDX stocks, beating LSTM and Transformer baselines.' },
  ],

  // Chips for the About Me window (all from the skills above)
  chips: ['Python', 'PyTorch', 'RAG', 'LLMs', 'Ollama', 'NLP', 'Transformers', 'Time-series', 'Anomaly detection', 'Knowledge graphs', 'Next.js', 'React', 'FastAPI', 'Firebase', 'n8n', 'SQL'],
};

export default resume;
