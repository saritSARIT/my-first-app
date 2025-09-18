
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import SideBar from './components/SideBar';
function App() {
  return (
    <div className="App">
     <Header/>
     <div className='container'>
      <SideBar/> 
      <main className='main'>
         Hello!!!
      </main>
     </div>
     <Footer/>
    </div>
  );
}

export default App;
