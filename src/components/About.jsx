import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-2xl opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?w=600&h=400&fit=crop" 
              alt="Passport" 
              className="relative rounded-2xl shadow-2xl border border-slate-700 w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Для кого этот курс?</h2>
            <p className="text-slate-400 mb-8 text-lg">
              Мы разделили группы по возрастам, чтобы материал был максимально интересен и понятен каждому ребёнку.
            </p>
            <div className="grid gap-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-xl">1</div>
                <div>
                  <h3 className="text-white font-bold text-lg">Группа "Junior"</h3>
                  <p className="text-slate-400 text-sm">4–5 класс</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold text-xl">2</div>
                <div>
                  <h3 className="text-white font-bold text-lg">Группа "Teen"</h3>
                  <p className="text-slate-400 text-sm">6–8 класс</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}