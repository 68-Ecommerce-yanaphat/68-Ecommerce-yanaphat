import React from 'react';

function Header() {
    const headerStyle = {
        display: 'inline-block',
        background: 'linear-gradient(90deg, #FFD3E2, #D0F4DE, #A5DEE5)',
        color: '#333',
        padding: '10px 20px',
        borderRadius: '16px',
        fontFamily: 'sans-serif',
        boxShadow: '2px 2px 12px rgba(0, 0, 0, 0.08)',
        fontWeight: 'bold',
        textAlign: 'center'
    };

    const containerStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 0' // ✅ ไม่เว้นสูงเกินไป
    };

    return (
        <div style={containerStyle}>
            <h1 style={headerStyle}>Digital Business Technology</h1>
        </div>
    );
}

export default Header;
