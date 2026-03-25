import { motion } from 'framer-motion';

const EDUCATION = [
  {
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    period: "Since Aug '23",
    score: 'B.Tech CSE',
    icon: '🎓',
  },
  {
    institution: 'Summer Training — DSA with C++',
    location: 'DSA Trainee & C++ Programming Learner',
    degree: 'Mastered core DSA concepts, built algorithmic problem-solving skills, and completed hands-on coding exercises in C++',
    period: "June '25",
    score: 'Training Certificate',
    icon: '🏋️',
  },
  {
    institution: 'Viswasai Junior College',
    location: 'Andhra Pradesh, Nellore',
    degree: 'Higher Secondary Education',
    period: "Apr '21 – Mar '23",
    score: 'Percentage: 93%',
    icon: '🏫',
  },
  {
    institution: 'Narayana School',
    location: 'Andhra Pradesh, Nellore',
    degree: 'Secondary Education',
    period: "Apr '20 – Mar '21",
    score: 'Percentage: 97%',
    icon: '📚',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28" style={{ background: '#080808' }}>
      <div className="absolute left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #2563eb, transparent)' }} />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#2563eb' }}>My Journey</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Education & Training</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full" style={{ background: '#2563eb' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, #2563eb, transparent)' }} />

          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={`relative flex flex-col md:flex-row items-start gap-6 mb-14 ${i % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}
            >
              {/* Dot */}
              <div
                className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-10 mt-2"
                style={{ background: '#2563eb', boxShadow: '0 0 12px rgba(37,99,235,0.5)' }}
              />

              {/* Card */}
              <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                <div className="glass-card p-6 rounded-xl">
                  <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <span className="text-lg">{edu.icon}</span>
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#2563eb' }}>{edu.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{edu.institution}</h3>
                  <p className="text-sm text-gray-400 mb-1">{edu.degree}</p>
                  <p className="text-xs text-gray-500">{edu.location}</p>
                  <div className="mt-3 inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ color: '#2563eb', background: 'rgba(37,99,235,0.1)' }}>
                    {edu.score}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

