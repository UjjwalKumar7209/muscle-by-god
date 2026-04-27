

const Transformations = () => {
  const testimonials = [
    {
      name: "Rahul M.",
      text: "Lost 8kg in 2 months without giving up my weekend meals. Adarsh makes it sustainable."
    },
    {
      name: "Vikram S.",
      text: "Gained serious muscle mass while working 10-hour desk shifts. The home workouts are killer."
    }
  ];

  return (
    <section id="transformations" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16 md:mb-24">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Real Results</h2>
        <div className="w-16 h-1 bg-accent"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
        {/* Placeholder Before/After 1 */}
        <div className="aspect-square bg-[#161616] border border-white/10 relative group overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-2xl uppercase tracking-widest">
            Transformation 1
          </div>
          <div className="absolute top-4 left-4 right-4 flex justify-between text-xs font-bold uppercase tracking-wider">
            <span className="bg-black/50 px-2 py-1 rounded-sm backdrop-blur-sm">Before</span>
            <span className="bg-accent/80 px-2 py-1 rounded-sm backdrop-blur-sm">After</span>
          </div>
        </div>
        
        {/* Placeholder Before/After 2 */}
        <div className="aspect-square bg-[#161616] border border-white/10 relative group overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-2xl uppercase tracking-widest">
            Transformation 2
          </div>
          <div className="absolute top-4 left-4 right-4 flex justify-between text-xs font-bold uppercase tracking-wider">
            <span className="bg-black/50 px-2 py-1 rounded-sm backdrop-blur-sm">Before</span>
            <span className="bg-accent/80 px-2 py-1 rounded-sm backdrop-blur-sm">After</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((test, index) => (
          <div key={index} className="p-8 bg-[#161616] border-l-4 border-accent">
            <p className="text-lg italic text-white/80 mb-6">"{test.text}"</p>
            <div className="font-bold">{test.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Transformations;
