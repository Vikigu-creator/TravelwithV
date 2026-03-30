import { motion } from 'framer-motion';
import { PlaneIcon } from './Icons';

export default function CTA() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-cyan-950/20"></div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Готовы к взлёту?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Группы маленькие — максимум 6 детей. Места ограничены! <br/>
            Запишитесь сейчас, и следующее путешествие станет первым, где ваш ребёнок заговорит по-английски без страха.
          </p>
          
          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-900 glow-shadow hover:-translate-y-1">
            <span>Записаться на курс</span>
            <PlaneIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="mt-6 text-sm text-slate-500">
            *Оплата возможна частями
          </p>
        </motion.div>
      </div>
    </section>
  );
}