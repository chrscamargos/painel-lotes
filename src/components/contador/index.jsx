import { useState } from "react";
import "./contador.css";

const minimo = 0;
const maximo = 50;

export default function Contador() {
    const [quantidade, setQuantidade] = useState(0);
    const [passo, setPasso] = useState(1);
    const [ultimoLoteRegistrado, setUltimoLoteRegistrado] = useState(null);

    // desafio 1: travas
    const decrementarDesabilitado = quantidade === minimo || quantidade - passo < minimo;
    const incrementarDesabilitado = quantidade === maximo || quantidade + passo > maximo;

    function incrementar() {
        if (incrementarDesabilitado) return;
        setQuantidade(quantidade + passo);
    }

    function decrementar() {
        if (decrementarDesabilitado) return;
        setQuantidade(quantidade - passo);
    }

    // desafio 3: passo de 1 a 10
    function alterarPasso(e) {
        const valor = parseInt(e.target.value, 10);
        if (Number.isNaN(valor)) {
            setPasso(1);
        } else {
            setPasso(Math.min(10, Math.max(1, valor)));
        }
    }

    // desafio 4: último lote
    function finalizarLote() {
        if (quantidade > 0) {
            setUltimoLoteRegistrado(quantidade);
        }
        setQuantidade(0);
    }

    // desafio 2: status visual
    let classe = "normal";
    let aviso = null;
    let badge = null;

    if (quantidade === maximo) {
        classe = "completo";
        badge = "Lote Fechado";
    } else if (quantidade >= 40) {
        classe = "alerta";
        aviso = "Capacidade quase atingida";
    }

    return (
        <section className="painel-lote">
            <h2>Painel de Controle de Lotes</h2>

            <div className={`display ${classe}`}>
                <span className="valor">{quantidade} / {maximo}</span>
                {aviso && <p className="aviso">{aviso}</p>}
                {badge && <span className="badge">{badge}</span>}
            </div>

            <label className="campo-passo">
                Passo (1 a 10):
                <input type="number" min="1" max="10" value={passo} onChange={alterarPasso} />
            </label>

            <div className="acoes">
                <button onClick={decrementar} disabled={decrementarDesabilitado}>- {passo}</button>
                <button onClick={incrementar} disabled={incrementarDesabilitado}>+ {passo}</button>
                <button onClick={finalizarLote}>Finalizar Lote</button>
            </div>

            {ultimoLoteRegistrado !== null && (
                <p className="ultimo-lote">Último lote concluído: {ultimoLoteRegistrado} caixas</p>
            )}
        </section>
    );
}