import { useState } from "react";

const Contador = () => {
  //AQUI VA LA LÓGICA!!!
  const [numero, setnumero] = useState(0);

  //   const incrementar = () => {
  //     setnumero(numero + 1);
  //   };
  const decrementar = () => {
    if (numero > 0) setnumero(numero - 1);
  };

  return (
    //AQUI VA HTML Y QUIZAS UN POCO DE LÓGICA!!!
    <section className="border rounded-4 text-center py-4">
      <h2 className="display-6">Contador</h2>
      <h5 className="lead">{numero}</h5>
      <button
        className="btn btn-success mx-1"
        onClick={() => setnumero(numero + 1)}
      >
        +
      </button>
      <button className="btn btn-danger mx-1" onClick={decrementar}>
        -
      </button>
    </section>
  );
};

export default Contador;
