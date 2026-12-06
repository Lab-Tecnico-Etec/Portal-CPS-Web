import { useState } from "react";
import { API_BASE_URL } from "../config/api";

export default function PublicSubmissionForm({ kind }) {
  const [message, setMessage] = useState("");
  const [withdrawalToken, setWithdrawalToken] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    setBusy(true);
    try {
      const response = await fetch(API_BASE_URL + "/api/v1/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          title: form.get("title"),
          summary: form.get("summary"),
          submitter_name: form.get("submitter_name"),
          contact_email: form.get("contact_email"),
          consent: form.get("consent") === "on",
          consent_scope: form.get("consent_scope") || "",
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Não foi possível enviar.");
      setWithdrawalToken(data.withdrawal_token);
      setMessage("Recebemos sua proposta. Ela ficará privada até a moderação.");
      element.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function withdraw(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    setBusy(true);
    try {
      const response = await fetch(
        API_BASE_URL + "/api/v1/submissions/withdraw/" + encodeURIComponent(form.get("withdrawal_token")),
        { method: "DELETE" },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Não foi possível retirar.");
      setMessage("A submissão foi retirada e os dados identificáveis foram removidos.");
      setWithdrawalToken("");
      element.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="submission-panel">
      <h2>{kind === "memorial" ? "Propor registro para o Memorial" : "Enviar proposta para moderação"}</h2>
      <p>O envio não publica conteúdo automaticamente. A equipe editorial analisará a proposta.</p>
      <form className="admin-form" onSubmit={submit}>
        <label>Título<input name="title" required minLength="4" maxLength="180" /></label>
        <label>Descrição<textarea name="summary" required minLength="20" maxLength="5000" /></label>
        <label>Seu nome<input name="submitter_name" required minLength="2" maxLength="160" /></label>
        <label>E-mail para contato<input name="contact_email" required type="email" /></label>
        {kind === "memorial" && (
          <label>
            Escopo do consentimento
            <textarea name="consent_scope" required minLength="12" placeholder="Explique quais nomes, imagens, relatos ou contribuições você autoriza analisar." />
          </label>
        )}
        <label className="consent-label">
          <input name="consent" type="checkbox" required />
          Autorizo o tratamento dos dados enviados para análise desta proposta e li as orientações de privacidade.
        </label>
        <button disabled={busy} type="submit">Enviar para moderação</button>
      </form>
      {message && <p className="admin-notice" role="status">{message}</p>}
      {withdrawalToken && (
        <div className="withdrawal-token">
          <strong>Token de retirada — guarde em local seguro:</strong>
          <code>{withdrawalToken}</code>
          <p>Ele é exibido uma única vez e permite solicitar a retirada da submissão.</p>
        </div>
      )}
      <form className="withdraw-form" onSubmit={withdraw}>
        <label>Solicitar retirada com token<input name="withdrawal_token" required /></label>
        <button disabled={busy} className="secondary-button" type="submit">Retirar minha submissão</button>
      </form>
    </div>
  );
}
