import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Serve static files from the Vite build directory
const distPath = path.join(__dirname, "public");

// Configure CSP with helmet
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        "'wasm-unsafe-eval'",
        "'unsafe-eval'",
        "blob:",
      ],
      styleSrc: [
        "'self'",
        "'sha256-7NkhbFtFyBIRRE6rRIBrYPqK/nHsFmiIhMaxienyNWc='",
        "'sha256-uW7Pv5EfGA8WrGKamLXO4LuT0Yh7UUdvlllJ3aS++uk='",
        "'sha256-38RhXrc7EdReTKsOm23ZPOCUgniTUUcjky8QOOrQx6o='",
        "'sha256-dQxcJ2/KpqAqwkFq2rXMI666sGdQDim/vrW2zQewOdg='"
      ],
      imgSrc: ["'self'", "data:", "blob:"],
      fontSrc: ["'self'", "data:"],
      connectSrc: [
        "'self'",
      ],
      frameSrc: ["'self'"],
      fontSrc: ["'self'", "data:"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
    reportOnly: false, // Set to true to test without blocking
  })
);

// Serve static files
app.use(express.static(distPath));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Serving files from: ${distPath}`);
  console.log("\nCSP is enabled. Check browser console for violations.");
});
