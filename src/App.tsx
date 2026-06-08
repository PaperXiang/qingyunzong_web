import { NavBar } from './components/NavBar/NavBar';
import { Hero } from './components/Hero/Hero';
import { Exploration } from './components/Exploration/Exploration';
import { Members } from './components/Members/Members';
import { Footer } from './components/Footer/Footer';
import { ParticleCanvas } from './components/ParticleCanvas/ParticleCanvas';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="bg-grid"></div>
      
      {/* 全局交互粒子背景 */}
      <ParticleCanvas />
      
      <NavBar />
      <main>
        <Hero />
        <Exploration />
        <Members />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
