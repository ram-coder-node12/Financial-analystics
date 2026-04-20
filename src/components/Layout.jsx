import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdList, MdAdd, MdAccountBalanceWallet, MdAnalytics } from 'react-icons/md';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="logo">
          <h2>Finance App</h2>
        </div>
        <ul className="nav-links">
          <li><NavLink to="/dashboard" className={({isActive}) => isActive ? "active" : ""}><MdDashboard /> Dashboard</NavLink></li>
          <li><NavLink to="/transactions" className={({isActive}) => isActive ? "active" : ""}><MdList /> Transactions</NavLink></li>
          <li><NavLink to="/transactions/new" className={({isActive}) => isActive ? "active" : ""}><MdAdd /> Add New</NavLink></li>
          <li><NavLink to="/budget" className={({isActive}) => isActive ? "active" : ""}><MdAccountBalanceWallet /> Budget</NavLink></li>
          <li><NavLink to="/analytics" className={({isActive}) => isActive ? "active" : ""}><MdAnalytics /> Analytics</NavLink></li>
        </ul>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
