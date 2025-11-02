import Carrinho from "./components/carrinho";
import Lista from "./components/carrinho/Lista";
import Comprado from "./components/carrinho/Lista/Comprados";

const App = () =>{
  return(
    <div>
  <Carrinho nome=" PS5" preco=" R$5000"/>
  <Lista des=" Nintendo Switch 2"/>
  <Comprado com=" Xbox Series" data=" 15/08/25"/>

    </div>
  )
}
export default App
