import FuncionMensaje from "../../../AppData/Local/Packages/5319275A.WhatsAppDesktop_cv1g1gvanyjgm/LocalState/sessions/9236164BCB1C68EB171BD212E6150D5D5606AF8F/transfers/2026-07/FuncionMensaje"
import CalcularEdad from "./CalcularEdad"
import Presentacion from "./Presentacion"
import Producto from "./Producto"
import ProductopStock from "./ProductpStock"
import SaludoUsuario2 from "./SaludoUsuario2"
import Perfil from "./Perfil"
import Panel from "./Panel"
import Notificaciones from "./Notificacion"
function App() {
  

  return (
    
      <div>
       <Presentacion></Presentacion>
       <CalcularEdad></CalcularEdad>
       <FuncionMensaje></FuncionMensaje>
       <Producto></Producto>
       <ProductopStock></ProductopStock>
       <SaludoUsuario2></SaludoUsuario2>
       
       <div>
      <h2>Perfiles</h2>

      <Perfil nombre="Carlos" edad={30} ciudad="Bogotá" />
      <Perfil nombre="Ana" edad={25} ciudad="" />
      <Perfil nombre="Luis" edad={40} />
      <Panel></Panel>
      <Notificaciones></Notificaciones>

    </div>
      </div>
     
  )
}

export default App
