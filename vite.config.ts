import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      "/api": {   //todas las peticiones que comiencen por /api se enviarán al servidor indicado
        target: "http://localhost:3000",  //dirección del backend Express
        changeOrigin: true,   //modifica la cabecera Host de la petición para que corresponda al servidor de destino
      },
    },
  },
});