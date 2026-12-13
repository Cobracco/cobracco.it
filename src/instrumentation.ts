// Eseguito da Next una volta, quando il server parte e prima che risponda a qualcuno.
// Il codice che usa `process.exit` sta in un file a parte perché Next compila questo anche
// per l'ambiente «edge», dove quelle funzioni non esistono.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { controllaLaConfigurazione } = await import("./instrumentation-node");
    controllaLaConfigurazione();
  }
}
