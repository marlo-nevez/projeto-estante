export default function ListaLivros({ Livros = [], aoAlternarLido, aoExcluir }){
    if(Livros.length === 0){
        return(
            <section className="cartao">
                <p className="vazio">Nenhum Livro cadastrado. User o formulário acima para começar.</p>
            </section>
        )
    }
    return (
        <>
        <section className="cartao tabela">
            <table>
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Cadastro em</th>
                        <th>Situação</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {Livros.map((livro) => (
                        <tr key={livro.id}>
                            <td>{livro.titulo}</td>
                            <td>{livro.autor}</td>
                            <td>{new Date(livro.createdAt).toLocaleDateString("pt-BR")}</td>
                            <td>
                                <span className={` selo ${livro.lido ? `selo-verde` : `selo-laranja`}`}>
                                    {livro.lido ? `Lido` : `Quero Ler`}
                                </span>
                            </td>
                            <td>
                                <div className="acoes">
                                <button type="button" className="acao-editar" onClick={() => aoAlternarLido(livro)}>
                                    {livro.lido ? `Marcar como não lido` : `Marcar como lido`}
                                </button>
                                <button type="button" className="acao-excluir" onClick={() => aoExcluir(livro)}>
                                    Excluir
                                </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
        </>
    )
}
