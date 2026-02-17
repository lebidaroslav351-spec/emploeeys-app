import React from 'react';
import AppInfo from '../app-info/App-info';
import SearchPanel from '../search-panel/Search-panel';
import AppFilter from '../app-filter/App-fliter';
import EmployeesList from '../employees-list/Employees-list';
import EmployeesAddForm from '../employees-add-form/Employees-add-form';

import "./app.css"

function App() {
    const totalEmployees = null;
    const bonusEmployees = null;

    return (
        <div className="app">
            <AppInfo total={totalEmployees} bonus={bonusEmployees} />

            <div className="search-panel">
                <SearchPanel />
                <AppFilter />
            </div>

            <EmployeesList />
            <EmployeesAddForm />
        </div>
    );
}

export default App;