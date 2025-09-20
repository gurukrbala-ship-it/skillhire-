import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CalendarDashboard from "./CalendarDashboard";
import SkillHierProfile from "./SkillHierProfile";
import Dashboard from "./Dashboard";
import Main from "./main";
import ChatList from './ChatList';
import ChatPage from './ChatPage';
import LoginPage from './Login';

function App() {
  return (
      <Routes>
        <Route path="/Dash" element={<Dashboard />} />
        <Route path="/profile" element={<SkillHierProfile />} />
        <Route path="/calendar" element={<CalendarDashboard />} />
        <Route path="/" element={<LoginPage />} />
        <Route path="/Main" element={<Main />} />
        <Route path="/ChatList" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatPage />} />
      </Routes>
  );
}

export default App;
