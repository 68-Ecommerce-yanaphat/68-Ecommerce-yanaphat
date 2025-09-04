import myPro from '../Yanaphat.jpg';

function Student(props) {
    const containerStyle = {
        backgroundColor: '#ffe6f0', // พื้นหลังชมพูอ่อน
        padding: '20px',
        borderRadius: '10px',
        width: '320px',
        fontFamily: 'Arial, sans-serif',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        margin: '50px auto',
        textAlign: 'center',
    };

    // สไตล์ไล่สีชมพู → ม่วง ใช้ทั้งหัวข้อและค่าด้านหลัง
    const gradientText = {
        background: 'linear-gradient(90deg, #ff69b4, #8a2be2)', // ไล่สีชมพู → ม่วง
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 'bold',
        display: 'inline-block',
    };

    const imgStyle = {
        width: '100px',
        height: '120px',
        borderRadius: '5px',
        marginTop: '10px',
        display: 'block',
        marginLeft: 'auto',
        marginRight: 'auto'
    };

    return (
        <div style={containerStyle}>
            <h3>
                <span style={gradientText}>Student name: </span>
                <span style={gradientText}>{props.name}</span>
            </h3>
            <h3>
                <span style={gradientText}>Student No: </span>
                <span style={gradientText}>{props.no}</span>
            </h3>
            <h3>
                <span style={gradientText}>Section: </span>
                <span style={gradientText}>{props.section}</span>
            </h3>
            <img src={myPro} alt='Profile' style={imgStyle} />
        </div>
    );
}

export default Student;
