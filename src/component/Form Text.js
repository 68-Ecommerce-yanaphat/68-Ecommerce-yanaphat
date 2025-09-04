import { useState } from "react";

const FormText = () => {
    const [name, setName] = useState('');

    const FormHandler = (event) => {
        event.preventDefault();
        alert('Name: ' + name);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>📝 Enter Your Name</h2>
            <form onSubmit={FormHandler} style={styles.form}>
                <input
                    type='text'
                    placeholder="Type your name..."
                    onChange={e => setName(e.target.value)}
                    value={name}
                    style={styles.input}
                />
                <input
                    type='submit'
                    value='Submit'
                    style={styles.button}
                />
            </form>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "400px",
        margin: "60px auto",
        padding: "30px",
        border: "2px solid #ffcce0",           // ขอบชมพูพาสเทล
        borderRadius: "15px",
        backgroundColor: "#fff0f5",             // พื้นหลังชมพูพาสเทล
        fontFamily: "'Segoe UI', sans-serif",
        boxShadow: "0 6px 16px rgba(255, 192, 203, 0.3)",
        textAlign: "center",
    },
    heading: {
        marginBottom: "25px",
        color: "#c2185b",                       // สีชมพูเข้ม
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "18px",
    },
    input: {
        padding: "12px",
        fontSize: "16px",
        borderRadius: "8px",
        border: "1px solid #e0e0e0",
        backgroundColor: "#e0f7fa",             // ฟ้าพาสเทล
        color: "#006064",
        outlineColor: "#f48fb1",
        transition: "0.3s",
    },
    button: {
        padding: "12px",
        fontSize: "16px",
        backgroundColor: "#f48fb1",             // ชมพูพาสเทลเข้ม
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "background-color 0.3s ease",
    },
};

export default FormText;
