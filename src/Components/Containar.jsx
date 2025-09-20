import React from "react";
import styles from './containar.module.css'
function Containar({ children }) {
  return <div className={styles.parentContainar}>{children}</div>;
}

export default Containar;
