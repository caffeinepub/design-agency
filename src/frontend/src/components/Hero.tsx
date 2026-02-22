export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x800.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>
      
      <div className="container relative z-10 px-6 lg:px-12 py-32">
        <div className="max-w-5xl">
          <h1 className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter mb-8">
            Design that
            <br />
            <span className="text-accent">speaks</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-muted-foreground max-w-2xl leading-relaxed">
            We craft digital experiences that captivate, inspire, and transform brands into unforgettable stories.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('portfolio');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-12 px-10 py-5 bg-accent text-accent-foreground font-bold text-lg tracking-wide uppercase hover:bg-accent/90 transition-all duration-300 hover:scale-105"
          >
            View Our Work
          </button>
        </div>
      </div>
    </section>
  );
}
