import logo from './logo.svg';
import './App.css';

function App() {
  const handlenamechange = () => {
    const names = ['Bob', 'Dave', 'kevin'];
    const idx = Math.floor(Math.random() * 3);
    return names[idx];
  
    // You can use names array as needed
  };

  const name = 'kevin'; // Define the name variable

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Hello {handlenamechange()}!
        </p>
      </header>
    </div>
  );
}

export default App;
