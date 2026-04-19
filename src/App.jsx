import Contador from "./components/Contador";
import Teoria from "./components/Teoria";

function App() {
  //Aqui se agg la logica del componente
  const comision = 23
  const modulo = 2
  return (
    <>
      <main className="container my-3">
        <h1 className="text-center">Hola mundo con React</h1>
        {/* <Teoria/> */}
        <Teoria comisionProps={comision} moduloProps={modulo}></Teoria>
        <Contador></Contador>
      </main>
    </>
  );
}
export default App;
