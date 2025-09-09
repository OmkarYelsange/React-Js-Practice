import styles from "./Buttons.module.css";

const Buttons = () => {
  let Buttons = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "9",
    "0",
    ".",
    "=",
  ];
  return (
    <div className={styles.buttons}>
      {Buttons.map((Button) => (
        <button className={styles.button} key={Button}>
          {Button}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
