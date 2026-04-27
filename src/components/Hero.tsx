

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 -z-10"></div>
      
      <div className="inline-block mb-6 px-4 py-1.5 border border-white/10 bg-white/5 backdrop-blur-sm">
        <span className="text-sm font-medium tracking-wide text-white/80 uppercase">MuscleByGod Coaching</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight max-w-4xl">
        Transform Your Body <br/>
        <span className="text-white/70">Even With a Busy Schedule 💪</span>
      </h1>
      
      <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
        Online Coaching for Busy Professionals Who Want Fat Loss & Muscle Gain without living in the gym.
      </p>
      
      <a 
        href="https://wa.me/1234567890" 
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-accent rounded-sm hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent focus:ring-offset-background"
      >
        Start Your Transformation
        <svg className="w-5 h-5 ml-2 -mr-1 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
      </a>
      
      <div className="mt-16 flex items-center gap-8 text-white/40 text-sm font-medium uppercase tracking-widest">
        <span>Personalized</span>
        <span className="w-1.5 h-1.5 bg-white/20"></span>
        <span>Science-based</span>
        <span className="w-1.5 h-1.5 bg-white/20"></span>
        <span>Results-driven</span>
      </div>
    </section>
  );
};

export default Hero;
