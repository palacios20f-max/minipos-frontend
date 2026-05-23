import { useState } from 'react' 
import './App.css' 
//Contenido de la pagina 
import CustomersPage from "./pages/CustomersPage"; 
import DepartamentPage from './pages/DepartamentsPage'; 
//Organizador de la interfaz 
import MainLayout from "./layouts/MainLayout"; 
//Contenedor del menú 
import SidebarMenu from "./components/SidebarMenu"; 
import { useAuth } from "./context/AuthContext"; 
import LoginPage from "./pages/LoginPage"; 
import PrivateRoute from "./components/PrivateRoute"; 
 
function App() { 
 
  const { user, logout } = useAuth(); 
  const [page, setPage] = useState("customers"); 
 
  
 
  function renderContent() { 
    switch (page) { 
      case "customers": 
        return <CustomersPage />; 
      case "departments": 
        return <DepartamentPage />;  
      default: 
        return <CustomersPage />; 
    } 
  } 
 
  const sidebar = ( 
    <div> 
      <SidebarMenu current={page} onChange={setPage} /> 
      <div className="mt-6 border-t pt-4"> 
        <p className="text-xs text-gray-500 mb-2">Hola, {user?.username}</p> 
        <button 
          onClick={logout} 
          className="text-sm text-red-600 hover:underline" 
        > 
          Cerrar sesión 
        </button> 
      </div> 
    </div> 
  ); 
 
  return ( 
    <PrivateRoute fallback={<LoginPage onSuccess={() => { }} />}> 
      <MainLayout sidebar={sidebar} content={renderContent()} /> 
    </PrivateRoute> 
  ); 
 
} 
 
export default App 