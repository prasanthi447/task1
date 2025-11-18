import React, { useState } from "react";

export default function App() {
  const [isOn, setIsOn] = useState(false);

  const toggleBulb = () => {
    setIsOn(prev => !prev);
  };

  return (
    <div style={styles.container}>
      <h1>Bulb On/Off</h1>
      <img
        src={
          isOn
            ? "https://www.w3schools.com/js/pic_bulbon.gif"
            : "https://www.w3schools.com/js/pic_bulboff.gif"
        }
        alt="Bulb"
        style={styles.image}
      />
      <br />
      <button onClick={toggleBulb} style={styles.button}>
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif"
  },
  image: {
    width: "200px",
    height: "auto"
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer"
  }
};
