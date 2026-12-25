/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import FaceVerification from './pages/FaceVerification';
import Voting from './pages/Voting';
import Admin from './pages/Admin';
import ForgotPass from './pages/ForgotPass';
import Dashboard from './pages/Dashboard';
import Resetpass from './pages/Resetpass';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-face" element={<FaceVerification />} />
          <Route path="/vote" element={<Voting />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reset-password" element={<Resetpass />} />
        </Routes>
      </Layout>
    </Router>
  );
}

