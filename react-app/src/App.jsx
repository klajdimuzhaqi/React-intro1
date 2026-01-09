import MainNavbar from './Components/MainNavbar';
import Sections from './Components/Sections';
import Cards from './Components/Cards';
import Hero from './Components/Hero';
import './App.css'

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
    <>
      <MainNavbar />
      <Hero />
      <Sections items={sectionItems} />
      <Cards items={cardItems} />
    </>
  );
}

export default App;
