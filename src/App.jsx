import MainApp from "./components/MainApp";
import Client from "./features/clientPages/Client";
import HeroPage from "./features/heropages/HeroPage";
import NavBar from "./features/navbars/NavBar"
import SpendClient from "./features/ScreenSpend/SpendClient";

function App() {
  let name  = "Munana Hori"
  return (
    <MainApp>
       <NavBar/>
       <HeroPage/>
       <Client/>
       <SpendClient/>
    </MainApp>
  )
}

export default App
