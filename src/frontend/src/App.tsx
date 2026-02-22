import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Portfolio />
      <Footer />
    </div>
  );
}

export default App;
