import './App.css';
import './index.css';
import Heading from './components/Heading';
import { RiPsychotherapyLine } from "react-icons/ri";
import Icon from './components/Icon';
import Card from './components/Card';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './home/Banner';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Page from './home/Page';
import Serivces from './services/Serivces';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Page />} />
          <Route path="/services" element={<Serivces />} />

        </Routes>

      </Router>

      {/* <Heading className="mt-[110px]" heading1={"Comprehensive "} heading2={" Therapy Services "} content={"lorem ipsum"}/>
      <Icon icon={<RiPsychotherapyLine className=" hover:text-white  min-h-[55px] rounded-full min-w-[55px] text-black mb-2 border border-primary round-[10px] border-black p-2 md:ml-0 hover:bg-green-500 text-5xl"/>}/>
      <Card/> */}
      {/* <Footer bg={"bg-black"} text={"text-white"}/> */}
    </div>
  );
}

export default App;
