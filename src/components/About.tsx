

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#111111] border-y border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/10 shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=2076&auto=format&fit=crop" 
            alt="Adarsh Singh" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
        
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Meet Adarsh Singh</h2>
          <div className="w-12 h-1 bg-accent mb-6"></div>
          <p className="text-lg text-white/70 leading-relaxed mb-6">
            Adarsh Singh is a fitness coach helping busy professionals achieve fat loss and muscle gain through structured training, personalized diet plans, and consistent guidance.
          </p>
          <p className="text-white/50 text-sm">
            He believes that fitness should fit into your lifestyle, not consume it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
