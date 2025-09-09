import styles from "./App.module.css";
import Buttons from "./components/Buttons";
import Display from "./components/Display";

function App() {
  return (
    <center>
      <h1>Calculator App</h1>
      <div className={styles.calculator}>
        <Display />
        <Buttons />
      </div>
    </center>
  );
}

export default App;
