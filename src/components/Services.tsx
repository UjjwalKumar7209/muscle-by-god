
import { Check } from 'lucide-react';

const Services = () => {
  const services = [
    "1-on-1 Personalized Coaching",
    "Customized Diet Plan (Flexible)",
    "Workout Plan (Gym or Home)",
    "Regular Support & Progress Tracking",
    "Form Correction via Video",
    "Direct WhatsApp Access to Adarsh"
  ];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 w-full relative">
          <div className="aspect-[4/5] bg-[#161616] border border-white/10 relative overflow-hidden flex items-center justify-center">
            {/* Using an Unsplash placeholder for coaching/fitness */}
            <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" alt="Coaching" className="absolute inset-0 w-full h-full object-cover opacity-80 grayscale mix-blend-luminosity" />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        </div>
        
        <div className="flex-1 w-full">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">What You Get</h2>
          <div className="w-16 h-1 bg-accent mb-12"></div>
          
          <ul className="space-y-6">
            {services.map((service, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className="mt-1 bg-white/10 p-1 rounded-sm">
                  <Check className="w-5 h-5 text-accent" />
                </div>
                <span className="text-lg md:text-xl text-white/80 font-medium">{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
