import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './Components/Sidebar/Sidebar';
import Home from './Components/Home/Home';
import Charts from './Components/Charts/Charts';
import RabEd from './Components/RabEd/RabEd';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Sidebar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/charts" element={<Charts />} />
            <Route path="/rabed" element={<RabEd />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

