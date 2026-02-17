import React from 'react';

function AppInfo({ total, bonus }) {
    return (
        <div className="app-info">
            <h1>Облік співробітників в компанії ClearDev</h1>
            <h2>Загальна кількість працівників: {total}</h2>
            <h2>Премію отримають: {bonus}</h2>
        </div>
    );
}

export default AppInfo;