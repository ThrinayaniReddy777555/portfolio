import { motion } from 'framer-motion';

const CERTIFICATES = [
  {
    title: 'AI Primer Certification',
    issuer: 'Infosys',
    date: "June '25",
    icon: '🤖',
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: "Sep '24",
    icon: '🌐',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: "Oct '23",
    icon: '📱',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-28" style={{ background: '#000000' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#2563eb' }}>Credentials</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Certificates</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full" style={{ background: '#2563eb' }} />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {CERTIFICATES.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6 rounded-xl group cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 border border-white/5"
                  style={{ background: 'rgba(37,99,235,0.1)' }}
                >
                  {cert.icon}
                </div>
                <span
                  className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                  style={{ color: '#2563eb', background: 'rgba(37,99,235,0.08)' }}
                >
                  {cert.date}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white leading-snug mb-2 group-hover:text-blue-400 transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs text-gray-500 font-medium">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
