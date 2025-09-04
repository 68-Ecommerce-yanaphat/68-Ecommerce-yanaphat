import { useState } from "react";

const RadioForm = () => {
    const [dept, setDept] = useState('');

    const departments = ["DBT", "IT", "food", "Marketing"];

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>🏢 What is your department?</h2>
            
            <div style={styles.radioGroup}>
                {departments.map((d) => (
                    <label key={d} style={styles.radioLabel}>
                        <input
                            type="radio"
                            name="rdDept"
                            value={d}
                            onClick={(e) => setDept(e.target.value)}
                            style={styles.radio}
                        />
                        {d}
                    </label>
                ))}
            </div>

            <hr style={styles.divider} />

            <h3 style={styles.result}>
                ✅ Your department:
                <span style={dept ? styles.deptSelected : styles.none}>
                    {dept || " None"}
                </span>
            </h3>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: "500px",
        margin: "50px auto",
        padding: "30px",
        border: "2px solid #ffd1dc",
        borderRadius: "15px",
        backgroundColor: "#fff0f5", // พื้นหลังพาสเทลชมพูอ่อน
        fontFamily: "Segoe UI, sans-serif",
        boxShadow: "0 6px 14px rgba(255, 182, 193, 0.25)",
    },
    heading: {
        textAlign: "center",
        marginBottom: "25px",
        color: "#d63384",
    },
    radioGroup: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "12px",
        paddingLeft: "25px",
    },
    radioLabel: {
        display: "flex",
        alignItems: "center",
        fontSize: "16px",
        backgroundColor: "#e0f7fa", // พาสเทลฟ้าอ่อน
        border: "1px solid #b2ebf2",
        padding: "8px 12px",
        borderRadius: "10px",
        cursor: "pointer",
        color: "#006064",
        transition: "background-color 0.3s ease",
    },
    radio: {
        marginRight: "10px",
        accentColor: "#ffb6c1", // สีชมพูพาสเทลสำหรับปุ่ม radio
    },
    divider: {
        margin: "25px 0",
        border: "none",
        height: "1px",
        backgroundColor: "#f8bbd0",
    },
    result: {
        textAlign: "center",
        fontSize: "18px",
        color: "#6a1b9a",
    },
    deptSelected: {
        display: "inline-block",
        marginLeft: "10px",
        padding: "6px 14px",
        backgroundColor: "#f3e5f5", // พาสเทลม่วงอ่อน
        color: "#4a148c",
        borderRadius: "10px",
        fontWeight: "bold",
    },
    none: {
        marginLeft: "10px",
        fontStyle: "italic",
        color: "#aaa",
    },
};

export default RadioForm;
