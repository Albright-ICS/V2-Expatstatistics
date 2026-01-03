import React from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import IcsSnapshot from './pages/IcsSnapshot';
import SchoolModels from './pages/SchoolModels';
import CostsIncomeSignals from './pages/CostsIncomeSignals';
import ExpatCostPressures from './pages/ExpatCostPressures';
import DataLiteracy from './pages/DataLiteracy';
import Inquiry from './pages/Inquiry';
import Sources from './pages/Sources';
import ChooseYourContext from './pages/ChooseYourContext';
import Studio from './pages/Studio';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/ics-snapshot', label: 'ICS Snapshot' },
  { to: '/school-models', label: 'School Models' },
  { to: '/costs-income-signals', label: 'Costs & Income' },
  { to: '/expat-cost-pressures', label: 'Cost Pressures' },
  { to: '/data-literacy', label: 'Data Literacy' },
  { to: '/inquiry', label: 'Inquiry' },
  { to: '/choose-your-context', label: 'Choose Context' },
  { to: '/studio', label: 'Studio' },
  { to: '/sources', label: 'Sources' }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-sand text-slate-900">
      <header className="sticky-nav bg-white shadow-sm border-b border-slate-200">
        <div className="container-page flex items-center justify-between py-3">
          <Link to="/" className="text-xl font-bold text-emerald-700">
            International-School Families
          </Link>
          <nav className="hidden lg:flex gap-3 text-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg font-medium ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="lg:hidden border-t border-slate-100 px-4 pb-3">
          <div className="flex flex-wrap gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full text-sm font-medium ${
                    isActive
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>
      <main className="container-page pt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ics-snapshot" element={<IcsSnapshot />} />
          <Route path="/school-models" element={<SchoolModels />} />
          <Route
            path="/costs-income-signals"
            element={<CostsIncomeSignals />}
          />
          <Route
            path="/expat-cost-pressures"
            element={<ExpatCostPressures />}
          />
          <Route path="/data-literacy" element={<DataLiteracy />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/choose-your-context" element={<ChooseYourContext />} />
          <Route path="/studio" element={<Studio />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="container-page py-6 text-sm text-slate-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>Designed for laptop-first classroom reading.</p>
          <p>
            Need a citation? Each stat links to{' '}
            <Link to="/sources" className="text-emerald-700 font-semibold">
              Sources
            </Link>
            .
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
