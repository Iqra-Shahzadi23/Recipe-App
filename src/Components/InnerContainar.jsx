import React from 'react'
import styles from './innerContainar.module.css'
function InnerContainar({children}) {
    return (
        <div className={styles.innerContainar}>
            {children}
        </div>
    )
}

export default InnerContainar
