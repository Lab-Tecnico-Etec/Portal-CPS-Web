import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Configuração mínima para execução local e evolução da aplicação.
export default defineConfig({plugins:[react()],server:{host:"0.0.0.0"}});