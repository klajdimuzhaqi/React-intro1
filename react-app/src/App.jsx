import MainNavbar from './Components/MainNavbar';
import Sections from './Components/Sections';
import Cards from './Components/Cards';
import Hero from './Components/Hero';
import './App.css'
import Footer from './Components/Footer';


const sectionItems = [
  { id: 'home', text: 'Home section' },
  { id: 'about', text: 'About section' },
  { id: 'contact', text: 'Contact section' },
];


const cardItems = [
  { title: 'Card 1', text: 'Teksti i card 1' },
  { title: 'Card 2', text: 'Teksti i card 2' },
  { title: 'Card 3', text: 'Teksti i card 3' },
  { title: 'Card 4', text: 'Teksti i card 4' },
];

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <MainNavbar />

      <main className="flex-grow-1">
        <Hero />
        <Sections items={sectionItems} />
        <Cards items={cardItems} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
