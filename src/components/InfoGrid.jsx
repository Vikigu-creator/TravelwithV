import { LaptopIcon, ClockIcon, CreditCardIcon } from './Icons';

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl hover:shadow-cyan-900/20 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export default function InfoGrid() {
  return (
    <section className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-l-4 border-l-cyan-500">
            <div className="flex items-center gap-3 mb-4">
              <LaptopIcon className="text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Что потребуется</h3>
            </div>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-2"><span className="text-cyan-500 mt-1">•</span> Компьютер/ноутбук</li>
              <li className="flex items-start gap-2"><span className="text-cyan-500 mt-1">•</span> Наушники с микрофоном</li>
              <li className="flex items-start gap-2"><span className="text-cyan-500 mt-1">•</span> Стабильный интернет</li>
              <li className="flex items-start gap-2"><span className="text-cyan-500 mt-1">•</span> Приложение Zoom</li>
            </ul>
          </Card>

          <Card className="border-l-4 border-l-amber-500">
            <div className="flex items-center gap-3 mb-4">
              <ClockIcon className="text-amber-400" />
              <h3 className="text-xl font-bold text-white">Расписание (МСК)</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-900/50 p-3 rounded-lg">
                <p className="text-white font-bold">Четверг, 15:00</p>
                <p className="text-slate-400 text-sm">Группа 4–5 класс</p>
              </div>
              <div className="bg-slate-900/50 p-3 rounded-lg">
                <p className="text-white font-bold">Пятница, 15:30</p>
                <p className="text-slate-400 text-sm">Группа 6–8 класс</p>
              </div>
            </div>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <CreditCardIcon className="text-purple-400" />
              <h3 className="text-xl font-bold text-white">Стоимость</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Полный курс (10 уроков)</p>
                <p className="text-2xl font-bold text-white">12 000 руб</p>
              </div>
              <div className="pt-4 border-t border-slate-700">
                <p className="text-slate-400 text-sm mb-1">Абонемент</p>
                <p className="text-xl font-bold text-white">1 300 руб / урок</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}