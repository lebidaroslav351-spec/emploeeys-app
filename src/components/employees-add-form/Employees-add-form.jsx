import React from 'react';

function EmployeesAddForm() {
    return (
        <div className="app-add-form">
            <h3>Додати нового співробітника</h3>
            <form className="add-form d-flex">
                <input
                  type="text"
                  className="form-control new-post-label"
                  placeholder="Його ім'я та прізвище?"
                />
                <input
                  type="number"
                  className="form-control new-post-label"
                  placeholder="З/П в $?"
                />
                <button type="submit" className="btn btn-outline-dark">
                    Додати
                </button>
            </form>
        </div>
    );
}

export default EmployeesAddForm;