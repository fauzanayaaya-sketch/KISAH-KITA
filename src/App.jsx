import Home from './pages/Home';
import AdminWidget from './components/AdminWidget';
import { AdminProvider } from './context/AdminContext';

function App() {
  return (
    <AdminProvider>
      <Home />
      <AdminWidget />
    </AdminProvider>
  );
}

export default App;
