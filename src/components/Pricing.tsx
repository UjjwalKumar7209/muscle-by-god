

const Pricing = () => {
  const plans = [
    { duration: "1 Month", price: "₹4,000" },
    { duration: "2 Months", price: "₹7,000", popular: true },
    { duration: "3 Months", price: "₹9,000" }
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-[#111111] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Invest in Yourself</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-white/60 max-w-2xl mx-auto">
            Custom plans designed based on your body, lifestyle, and goals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative p-8 flex flex-col items-center text-center border ${plan.popular ? 'border-accent bg-[#161616]' : 'border-white/10 bg-[#161616]'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 transform -translate-y-1/2 bg-accent text-white px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.duration}</h3>
              <div className="text-4xl font-extrabold text-white mb-8">{plan.price}</div>
              
              <a 
                href="https://wa.me/1234567890" 
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 font-bold transition-all duration-200 rounded-sm ${plan.popular ? 'bg-accent text-white hover:bg-accent/90' : 'bg-white text-black hover:bg-gray-200'}`}
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
