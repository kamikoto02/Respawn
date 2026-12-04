import './App.css';
import Header from "./components/header/Header";
import Banner from "./components/banner/Banner";
import VR from "./components/vr/VR";
import RespawnDetails from "./components/respawnDetails/RespawnDetails";
import Cosplay from "./components/cosplay/Cosplay";

function App() {
  return (
    <div className="App">
      <Header />
      <Banner />
      <VR/>
      <RespawnDetails/>
      <Cosplay/>
    </div>
  );
}

export default App;
