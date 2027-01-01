export default function ListaLivros({ Livros = [] }){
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
                    </tr>
                </thead>
                <tbody>
                    {Livros.map((livro) => (
                        <tr key={livro.id}>
                            <td>{livro.titulo}</td>
                            <td>{livro.autor}</td>
                            <td>{new Date(livro.createdAt).toLocaleDateString("pt-BR")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
        </>
    )
}
