

const LeadQualification = () => {
  const requirements = [
    "Name, Age, Gender",
    "Height & Weight",
    "Current Health Issues / Injuries",
    "Food Preferences (Veg/Non-Veg)",
    "Past Workout Experience",
    "Gym or Home Preference",
    "Available Training Days & Timing"
  ];

  return (
    <section id="start" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Ready to Start?</h2>
      <div className="w-16 h-1 bg-accent mx-auto mb-10"></div>
      
      <p className="text-xl text-white/80 mb-12">
        To build the best plan for you, please have the following information ready when you message me:
      </p>
      
      <div className="bg-[#161616] border border-white/10 p-8 md:p-12 text-left mb-12 inline-block w-full max-w-2xl">
        <ul className="space-y-4">
          {requirements.map((req, index) => (
            <li key={index} className="flex items-center gap-4 text-lg">
              <div className="w-2 h-2 bg-accent rounded-full shrink-0"></div>
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <a 
          href="https://wa.me/1234567890" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white transition-all duration-200 bg-accent rounded-sm hover:bg-accent/90"
        >
          Start Your Plan
        </a>
      </div>
    </section>
  );
};

export default LeadQualification;
