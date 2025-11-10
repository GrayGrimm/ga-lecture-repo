const App = () => {

   const todos = [
    {text: 'Learn JavaScript', done: true},
    {text: 'Learn JSX', done: false},
    {text: 'Learn HTML', done: true},
    {text: 'Learn CSS', done: true},
    {text: 'Master React', done: false},
  ];

  const todoList = todos.map((todo, index) => 
      <li key={index}>
        {todo.done ? `Task Completed - ${todo.text}` : todo.text}
      </li>
      )

  return (
    <>
    <h1>Javascript in JSX</h1>
    <p>{todos.text}</p>

    <h2>Conditional Rendering</h2>
    <p>{todos.done ? `Task Completed - ${todos.text}` : todos.text}</p>
    
    <h2>Looping with JSX</h2>
    <ul>
      {todoList}
    </ul>
    </>
  );
};

export default App;