import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { Dashboard } from "./components/Dashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Temporary CSS test - remove after verifying styles work
  if (typeof window !== 'undefined') {
    console.log('✅ Tailwind CSS loaded:', 
      getComputedStyle(document.body).getPropertyValue('--color-primary') !== ''
    );
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return <Dashboard onLogout={() => setIsLoggedIn(false)} />;
}