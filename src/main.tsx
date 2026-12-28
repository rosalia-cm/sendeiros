import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import DemoUserProvider from "./context/DemoUserProvider";
import RegistrationProvider from "./context/RegistrationProvider";


import "./index.css";

// App contiene nuestras páginas y componentes, lo envolvemos con DemoUserProvider 
// para que todos puedan acceder al usuario compartido.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoUserProvider>
        <RegistrationProvider>
          <App />
        </RegistrationProvider>
    </DemoUserProvider>
  </StrictMode>
);
