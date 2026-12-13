# Frontend — Portal CPS
Base React 19 + Vite + JavaScript.

```bash
cd frontend
npm install
npm run dev
```
Build: `npm run build`. Componentes compartilhados ficam em `src/components`, rotas em `src/pages`, dados temporários em `src/data` e estilos em `src/styles`. Substituir dados locais por serviços da API quando os contratos forem definidos. Revisar identidade, logo, cores e tipografia com Design e com os protótipos Canva.

## Configuração da API

Copie `.env.example` para `.env.local` e ajuste `VITE_API_BASE_URL` para a URL pública da API, sempre incluindo `/api/v1`. Em desenvolvimento local, o frontend usa `http://localhost:8000/api/v1` como padrão. Em produção, a variável é obrigatória: sem ela, a tela de conta informa que o serviço não está configurado e não tenta chamar localhost.

A sessão salva o token de acesso no armazenamento do navegador e valida o token com `GET /auth/me` ao abrir a tela de conta. Para produção com dados reais, recomenda-se evoluir para cookie `HttpOnly`, `Secure` e `SameSite`, além de proteção CSRF, antes de ampliar o uso.
