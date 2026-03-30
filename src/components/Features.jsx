import { motion } from 'framer-motion';
import { featuresData } from '../data/courseData';
import { CheckIcon } from './Icons';

const SectionTitle = ({ children }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{children}</h2>
    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto mt-6 rounded-full"></div>
  </div>
);

export default function Features() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionTitle>Почему этот курс особенный?</SectionTitle>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600 shadow-lg shadow-cyan-900/20">
                <CheckIcon className="w-8 h-8 text-cyan-400" />
              </div>
              <p className="text-slate-200 font-medium">{feature}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}