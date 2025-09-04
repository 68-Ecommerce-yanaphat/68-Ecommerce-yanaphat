import { useState } from 'react';

// สอนการใช้งาน useState ใน React
const ReactState = () => {
    const [name, setName] = useState('John');
    const [age, setAge] = useState('30');

    const updateInfo = () => {
        setName('Beem');
        setAge(19);
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.text}>👤 Name: <span style={styles.value}>{name}</span></h1>
            <h1 style={styles.text}>🎂 Age: <span style={styles.value}>{age}</span></h1>
            <button onClick={updateInfo} style={styles.button}>
                💖 Update Info
            </button>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '400px',
        margin: '50px auto',
        padding: '30px',
        backgroundColor: '#ffe6f0', // สีชมพูอ่อน
        borderRadius: '15px',
        border: '2px solid #f8c6d8',
        boxShadow: '0 4px 12px rgba(255, 192, 203, 0.3)',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
    },
    text: {
        color: '#d63384',
        marginBottom: '10px',
    },
    value: {
        color: '#8a004f',
        fontWeight: 'bold',
    },
    button: {
        marginTop: '20px',
        padding: '10px 20px',
        backgroundColor: '#f78fb3',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    },
};

export default ReactState;
