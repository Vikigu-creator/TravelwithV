import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop" 
          alt="Airport Twilight" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-semibold mb-6 backdrop-blur-sm">
            Новый набор открыт
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Английский для <br/>
            <span className="gradient-text">Путешествий</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Мечтаете свободно общаться за границей? Научим вашего ребёнка реальному разговорному английскому: от заказа кофе до поиска чемодана.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#program" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 glow-shadow">
              Смотреть программу
            </a>
            <a href="#cta" className="bg-slate-800/80 hover:bg-slate-700 text-white font-medium py-4 px-8 rounded-full backdrop-blur-sm border border-slate-600 transition-all">
              Узнать цену
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}