"use client";
import { useState } from "react";
import Modal from "./Modal";

type Props = { onSave: (valor: number, nota: string) => void; onClose: () => void };

export default function OfferDialog({ onSave, onClose }: Props) {
  const [valor, setValor] = useState("");
  const [nota, setNota] = useState("");
  const numero = parseFloat(valor.replace(",", "."));
  return (
    <Modal title="Oferta da aula" onClose={onClose}>
      <label htmlFor="valor">Valor (R$)</label>
      <input id="valor" className="input" inputMode="decimal" placeholder="0,00" value={valor} onChange={(e) => setValor(e.target.value)} autoFocus />
      <label htmlFor="nota">Anotação (opcional)</label>
      <textarea id="nota" className="input" rows={3} value={nota} onChange={(e) => setNota(e.target.value)} />
      <button className="primary" disabled={!(numero >= 0)} onClick={() => { onSave(numero, nota); onClose(); }}>Salvar oferta</button>
      <button className="ghost" onClick={onClose}>Cancelar</button>
    </Modal>
  );
}
