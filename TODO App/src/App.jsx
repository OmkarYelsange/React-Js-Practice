import Todo1 from "./components/Todo1";
import Todo2 from "./components/Todo2";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import "./App.css";

function App() {
  return (
    <center>
      <AppName />
      <AddTodo />
      <div className="todo-container">
        <Todo1 />
        <Todo2 />
      </div>
    </center>
  );
}

export default App;
