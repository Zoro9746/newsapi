import { useState} from 'react';
import './App.css';
import News from './components/News';

function App() {
  // Create a State to Store the selected category
  const [category , setCategory]= useState("general");

  return (
    <div className="App">
      <h1>News Apllication</h1>
      <button onClick={() => setCategory("general") }>General</button>
      <button onClick={() => setCategory("technology") }>Technology</button>
      <button onClick={() => setCategory("sports") }>Sports</button>
      {/* Passing the category to news */}
      <News category ={category}/>
     
    </div>
  );
}

export default App;
