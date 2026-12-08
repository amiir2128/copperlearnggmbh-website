// Öffnet die Einwilligungs-Einstellungen von Google („Datenschutz und Mitteilungen“ in AdSense).
// Die Einwilligungsabfrage selbst wird über das AdSense-Skript in index.html ausgeliefert.
export function openConsentSettings() {
  window.googlefc = window.googlefc || {}
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || []
  window.googlefc.callbackQueue.push(() => window.googlefc.showRevocationMessage())
}
