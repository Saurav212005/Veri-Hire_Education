import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CopilotKit } from "@copilotkit/react-core";
import "@copilotkit/react-ui/styles.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CopilotKit publicApiKey="ck_pub_d42f84dda6ee6944fa29fef4c574cf7d">
      <App />
    </CopilotKit>
  </StrictMode>,
)
