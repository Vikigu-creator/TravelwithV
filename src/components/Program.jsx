import { motion } from 'framer-motion';
import { programData } from '../data/courseData';
import { PlaneIcon, MapPinIcon, UsersIcon, CheckIcon } from './Icons';

const getIcon = (iconName, className) => {
  switch(iconName) {
    case 'plane': return <PlaneIcon className={className} />;
    case 'map': return <MapPinIcon className={className} />;
    case 'users': return <UsersIcon className={className} />;
    default: return <PlaneIcon className={className} />;
  }
};

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl hover:shadow-cyan-900/20 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{children}</h2>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto">{subtitle}</p>}
    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto mt-6 rounded-full"></div>
  </div>
);

export default function Program() {
  return (
    <section id="program" className="py-20 bg-slate-900/30">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="10 увлекательных модулей, которые превратят изучение языка в приключение">
          Программа полёта
        </SectionTitle>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:-translate-y-2">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-4xl font-black text-slate-800/50">0{item.id}</span>
                  {getIcon(item.icon, "text-cyan-400 w-6 h-6")}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{item.desc}</p>
                <div className="pt-4 border-t border-slate-700/50">
                  <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-1">
                    <CheckIcon className="w-3 h-3" /> {item.highlight}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}