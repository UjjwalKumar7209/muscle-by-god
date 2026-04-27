
import { Clock, HelpCircle, TrendingDown } from 'lucide-react';

const Problem = () => {
  const painPoints = [
    {
      icon: <Clock className="w-8 h-8 text-white/60 mb-4" />,
      title: "No Time for Structured Workouts",
      description: "You're busy with work and life. Spending 2 hours in the gym every day isn't an option."
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-white/60 mb-4" />,
      title: "Confusion About Diet",
      description: "Information overload. You don't know what to eat, when to eat, or how much to eat."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-white/60 mb-4" />,
      title: "Inconsistent Results",
      description: "You've tried programs before but fell off track. You need accountability and a sustainable plan."
    }
  ];

  return (
    <section id="problem" className="py-24 px-6 bg-[#111111] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Sound Familiar?</h2>
          <div className="w-16 h-1 bg-accent"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {painPoints.map((point, index) => (
            <div key={index} className="p-8 border border-white/10 bg-[#161616] hover:bg-[#1A1A1A] transition-colors duration-300">
              {point.icon}
              <h3 className="text-xl font-semibold mb-4">{point.title}</h3>
              <p className="text-white/60 leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
