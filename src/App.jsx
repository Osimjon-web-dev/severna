import "./App.css";
import Aksiya from "./components/Aksiya";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Map from "./components/Map";
import Navbar from "./components/Navbar";
import Savat from "./components/Savat";
import Stat from "./components/Stat";
 
 
function App() {
  return (
    <>
    <Navbar/>
    <Header/>
    <Aksiya/>
    <Savat/>
    <Map/>
    <Stat/>
    <Footer/>
    </>
  );
}

export default App;
