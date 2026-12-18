import { useState } from "react";

export default function FormLivro({ aoCadastrar }){
    const [titulo, setTitulo] = useState("")
    const [autor, setAutor] = useState("")

    async function enviar(evetno){
        evetno.preventDefault()
        const deuCerto = await aoCadastrar({ titulo, autor })
        //Só limpa os campos se salvou; no erro, o que foi digitado fica.
        if(deuCerto){
            setTitulo(``)
            setAutor(``)
        }
    }

    return(
        <>
            <form action="" onSubmit={enviar} className="cartao">
            <div className="grade-form">
                <label htmlFor="">
                    Titulo * 
                    <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required maxLength={150} />
                </label>
                <label htmlFor="">
                    Autor *
                    <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required maxLength={100} />
                </label>
            </div>    
            <div className="rodape-form">
                <span></span>
                <button type="submit">Cadastrat Livro</button>
            </div>
            </form>       
        </>
    )
}