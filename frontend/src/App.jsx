// import logo from "../public/react.svg"
import { useEffect, useState } from "react";
import { chamarApi } from "./api.js";
export default function App() {
    const [apiNoAr, setApiNoAr] = useState(null)

    useEffect(() => {
        chamarApi("/api/health")
        .then(()=> setApiNoAr(true))
        .catch((err) => {
            console.error("error real:", err) 
            setApiNoAr(false)
        })
    }, [])
  return (
    <>
      <header className="topo">
        <div className="topo-conteudo">
          <span className="marca">
            <img src="/react.svg" alt="SENAI" />
          </span>
          <nav>
            <a className="ativo" href="/">
              Minha Estante
            </a>
          </nav>
        </div>
      </header>
      <main>
        <h1>Minha Estante</h1>
        <p className="subtitulo">
          Cadastre os livros que você quer ler e acompanhe a leitura.{" "}
        </p> 
        {apiNoAr === true && <p className="alerta alerta-ok">API conectada.</p>}
        {apiNoAr === false && (
            <p className="alerta alerta-erro">
                A API não respondeu. Confira se o backend está rodando 
            </p>
        )}
      </main>
    </>
  );
}
