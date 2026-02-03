import './App.css';
import MyHeader from './components/MyHeader/MyHeader';
import Left from './components/Left/Left';
import Card1 from './components/Card1/Card1';
import Card2 from './components/Card2/Card2';

function App() {
  return (
    <div>
      <MyHeader />
      <div className="main-container">
        <Left />
        <div className="box">
          <Card1 />
          <Card2 />
        </div>
      </div>
    </div>
  );
}

export default App;
