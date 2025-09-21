import logo from './logo.svg';
import './App.css';
import MyFirstComponent from './MyFirstComponent';



function App() {
  const tasks = [
    { id: 1, title: "Doing my home works" },
    { id: 2, title: "Reading a book" },
    { id: 3, title: "Studying" },
    { id: 4, title: "Exercising" },
    { id: 5, title: "Playin games" },
  ];

  const myTasksList = tasks.map((task) => {
    return <li style={{ background: "green" }} key={task.id}>{task.title}</li>
  });
  // Making a list with map function in react (higher order function example)
  // can also be done with for loop but map is more common in react
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        <h1>Tarmeez Academy </h1>
        <MyFirstComponent />
        <div>
          <ul>
            {myTasksList}
          </ul>
        </div>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}




export default App;
