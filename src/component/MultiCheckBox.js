import { useState } from "react";

export default function MultiCheckBox() {
    const programs = ["C", "Java", "Python", "JavaScript"];
    const [prgs, setPrgs] = useState([]);

    const handleChange = (e) => {
        if (e.target.checked) {
            setPrgs([...prgs, e.target.value]);
        } else {
            setPrgs(prgs.filter((p) => p !== e.target.value));
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}> Select Your Favorite Programming Languages</h2>
            
            <div style={styles.checkboxContainer}>
                {programs.map((p) => (
                    <label key={p} style={styles.checkboxLabel}>
                        <input 
                            type="checkbox" 
                            value={p} 
                            onChange={handleChange}
                            style={styles.checkbox}
                        />
                        {p}
                    </label>
                ))}
            </div>

            <hr style={styles.divider} />

            <h3 style={styles.result}>
                ✅ You chose:
                {prgs.length > 0 ? (
                    prgs.map((p, i) => (
                        <span key={i} style={styles.selectedItem}>
                            {p}
                        </span>
                    ))
                ) : (
                    <span style={styles.none}> None</span>
                )}
            </h3>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "500px",
        margin: "40px auto",
        padding: "25px",
        border: "2px solid #f8d7da",
        borderRadius: "15px",
        backgroundColor: "#fff0f5", // พื้นหลังพาสเทลชมพูอ่อน
        fontFamily: "Segoe UI, sans-serif",
        boxShadow: "0 4px 12px rgba(255, 182, 193, 0.3)",
    },
    heading: {
        textAlign: "center",
        color: "#a05278",
        marginBottom: "20px",
    },
    checkboxContainer: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "20px",
    },
    checkboxLabel: {
        display: "flex",
        alignItems: "center",
        backgroundColor: "#e0f7fa", // พาสเทลฟ้าอ่อน
        border: "1px solid #b2ebf2",
        padding: "10px 14px",
        borderRadius: "10px",
        cursor: "pointer",
        color: "#006064",
        fontWeight: "500",
        transition: "all 0.3s ease",
    },
    checkbox: {
        marginRight: "8px",
    },
    divider: {
        margin: "20px 0",
        border: "none",
        height: "1px",
        backgroundColor: "#f8bbd0",
    },
    result: {
        textAlign: "center",
        fontSize: "18px",
        color: "#6a1b9a",
    },
    selectedItem: {
        display: "inline-block",
        marginLeft: "8px",
        padding: "6px 12px",
        backgroundColor: "#f3e5f5", // พาสเทลม่วงอ่อน
        color: "#4a148c",
        borderRadius: "8px",
        fontWeight: "bold",
    },
    none: {
        marginLeft: "8px",
        color: "#bbb",
        fontStyle: "italic",
    },
};
