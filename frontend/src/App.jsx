import { useEffect, useState } from "react";
import { chamarApi } from "./api.js"
import FormLivro from "./components/FormLivro.jsx"
import ListaLivro from "./components/ListaLivro.jsx"

const ERRO_API = `A api não respondeu. Confira se o backend está rodando.`;

export default function App() {
  const [livros, setLivros] = useState([]);
  const [mensagem, setMensagem] = useState("");

  function carregarLivros() {
    return chamarApi("/api/livros")
      .then(setLivros)
      .catch(() => setMensagem({ tipo: `erro`, texto: ERRO_API }));
  }

  useEffect(() => {
    chamarApi("/api/livros")
    .then(setLivros)
    .catch(() =>  setMensagem({tipo: `erro`, texto: ERRO_API}));
  }, []);

  async function cadastrar(livro) {
    try {
      await chamarApi("/api/livros", {
        method: "POST",
        body: JSON.stringify(livro),
      });
      setMensagem({ tipo: "ok", texto: "Livro cadastrado." });
      await carregarLivros();
      return true;
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
      return false;
    }
  }
  async function alternarLido(livro) {
    try{
      await chamarApi(`/api/livros/${livro.id}/lido`, {method: `PATCH`})
      await carregarLivros()
    }catch(erro){
      setMensagem({tipo: `erro`, texto: erro.message })
    }
  }

  async function excluir(livro) {
    if(!window.confirm(`Excluir "${livro.titulo}"?`)) return
    try{
      await chamarApi(`/api/livros/${livro.id}`, {method: `DELETE`})
      setMensagem({tipo: `ok`, texto: `Livro excluido.`})
      await carregarLivros()
    }catch(erro){
      setMensagem({tipo: `erro`, texto: erro.message })
    }
  }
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
          Cadastre os livros que você quer ler e acompanhe a leitura.
        </p>
        {mensagem && (
          <p className={`alerta alerta-${mensagem.tipo}`}>{mensagem.texto}</p>
        )}
       <FormLivro aoCadastrar={cadastrar} />
       <ListaLivro Livros={livros} aoAlternarLido={alternarLido} aoExcluir={excluir}/>
      </main>
    </>
  );
}
