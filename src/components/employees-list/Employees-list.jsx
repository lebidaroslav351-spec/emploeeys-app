import React from 'react';
import EmployeesListItem from '../employees-list-item/Employees-list-item';

function EmployeesList() {
    const employeesData = [
        { id: 1, name: 'John S.', salary: 800 },
        { id: 2, name: 'Alex M.', salary: 3000 },
        { id: 3, name: 'Peter B.', salary: 5000 },
    ];

    return (
        <ul className="app-list list-group">
            {employeesData.map(employee => (
                <EmployeesListItem key={employee.id} {...employee} />
            ))}
        </ul>
    );
}

export default EmployeesList;