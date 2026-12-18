// import logo from "../public/react.svg"
export default function App() {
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
      </main>
    </>
  );
}
