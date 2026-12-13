import {useEffect, useState} from "react";
import {Link} from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "");

export default function AuthPage() {
  const [mode,setMode] = useState("login");
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  const [success,setSuccess] = useState("");
  const [user,setUser] = useState(null);
  const [loadingSession,setLoadingSession] = useState(true);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("portalCpsToken");
    if (!token) {
      setLoadingSession(false);
      return () => { active = false; };
    }
    if (!API_BASE_URL) {
      setError("O serviço de contas ainda não foi configurado neste ambiente.");
      setLoadingSession(false);
      return () => { active = false; };
    }
    fetch(API_BASE_URL + "/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then(async response => {
        if (response.status === 401) {
          localStorage.removeItem("portalCpsToken");
          localStorage.removeItem("portalCpsUser");
          if (active) setUser(null);
          return;
        }
        if (!response.ok) throw new Error("Não foi possível validar sua sessão.");
        const currentUser = await response.json();
        localStorage.setItem("portalCpsUser", JSON.stringify(currentUser));
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setError("Não foi possível validar sua sessão. Verifique a conexão com o Portal CPS.");
      })
      .finally(() => { if (active) setLoadingSession(false); });
    return () => { active = false; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (mode === "register" && password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }
    if (!API_BASE_URL) {
      setError("O serviço de contas não está configurado para este ambiente.");
      return;
    }
    setLoading(true);
    try {
      const endpoint = mode === "register" ? "/auth/register" : "/auth/login";
      const payload = mode === "register"
        ? {name: name.trim().replace(/\s+/g, " "), email: email.trim().toLowerCase(), password}
        : {email: email.trim().toLowerCase(), password};
      const response = await fetch(API_BASE_URL + endpoint, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = data.detail;
        throw new Error(typeof detail === "string" ? detail : "Não foi possível concluir o acesso. Confira os dados e tente novamente.");
      }
      localStorage.setItem("portalCpsToken", data.access_token);
      localStorage.setItem("portalCpsUser", JSON.stringify(data.user));
      setUser(data.user);
      setSuccess(mode === "register" ? "Cadastro realizado. Sua conta já está conectada." : "Login realizado com sucesso.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Não foi possível conectar ao serviço de contas. Verifique se a API está disponível.");
    } finally {
      setLoading(false);
    }
  }

  function signOut() {
    localStorage.removeItem("portalCpsToken");
    localStorage.removeItem("portalCpsUser");
    setUser(null);
    setSuccess("Você saiu da sua conta.");
    setError("");
  }

  if (loadingSession) return <section className="account-page"><div className="account-panel" role="status"><p className="account-intro">Validando sua sessão...</p></div></section>;

  if (user) return <section className="account-page">
    <div className="account-panel">
      <p className="account-kicker">PORTAL CPS · CONTA</p>
      <h1>Olá, {user.name.split(" ")[0]}.</h1>
      <p className="account-intro">Você está conectado ao Portal CPS.</p>
      <div className="account-summary"><span>Nome</span><strong>{user.name}</strong><span>E-mail</span><strong>{user.email}</strong></div>
      {success && <p className="account-feedback success" role="status">{success}</p>}
      <button className="account-submit" type="button" onClick={signOut}>Sair da conta</button>
      <Link className="account-back" to="/">Voltar para Home</Link>
    </div>
  </section>;

  return <section className="account-page">
    <div className="account-panel">
      <p className="account-kicker">CENTRO PAULA SOUZA · ETEC ITAQUERA</p>
      <h1>{mode === "login" ? "Entre na sua conta" : "Crie sua conta"}</h1>
      <p className="account-intro">{mode === "login" ? "Informe seus dados para continuar." : "Preencha seus dados para criar seu acesso ao Portal CPS."}</p>
      <div className="account-switch" role="tablist" aria-label="Acesso à conta">
        <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "selected" : ""} onClick={() => {setMode("login");setError("");setSuccess("");}}>Entrar</button>
        <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "selected" : ""} onClick={() => {setMode("register");setError("");setSuccess("");}}>Cadastrar-se</button>
      </div>
      <form className="account-form" onSubmit={submit}>
        {mode === "register" && <label>Nome completo<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Digite seu nome completo" minLength={2} maxLength={160} required/></label>}
        <label>{mode === "login" ? "Usuário (e-mail)" : "E-mail"}<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder={mode === "login" ? "Digite seu usuário" : "Digite seu e-mail"} maxLength={254} required/></label>
        <label>Senha<span className="password-control"><input type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Digite sua senha" minLength={8} maxLength={128} required/><button type="button" onClick={()=>setShowPassword(v=>!v)}>{showPassword ? "Ocultar" : "Mostrar"}</button></span></label>
        {mode === "register" && <label>Confirmar senha<input type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Digite a senha novamente" minLength={8} maxLength={128} required/></label>}
        {mode === "login" && <p className="account-help">Esqueceu a senha? A recuperação de acesso será habilitada após a configuração do serviço de e-mail.</p>}
        {error && <p className="account-feedback error" role="alert">{error}</p>}
        {success && <p className="account-feedback success" role="status">{success}</p>}
        <button className="account-submit" type="submit" disabled={loading}>{loading ? "Aguarde..." : mode === "login" ? "LOGAR" : "CADASTRAR"}</button>
      </form>
      <p className="account-footnote">{mode === "login" ? <>Ainda não tem uma conta? <button type="button" onClick={()=>{setMode("register");setError("");}}>Cadastre-se</button></> : <>Já possui uma conta? <button type="button" onClick={()=>{setMode("login");setError("");}}>Entre aqui</button></>}</p>
      <p className="account-brandline">Centro Paula Souza · Etec Itaquera</p>
    </div>
  </section>;
}
