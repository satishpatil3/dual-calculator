import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import IOSCalculator from './components/IOSCalculator';
import AndroidCalculator from './components/AndroidCalculator';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ios" element={<IOSCalculator />} />
        <Route path="/android" element={<AndroidCalculator />} />
      </Routes>
    </Router>
  );
}

export default App;
