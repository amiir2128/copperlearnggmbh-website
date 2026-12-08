import { Link } from 'react-router-dom'
import { SITE } from '../config'

// Alle Buttons zur Nachhilfe-App. Solange SITE.appLive false ist,
// führen sie zur Seite „App startet bald“ statt zur unfertigen App.
export default function AppLink({ className, children }) {
  if (SITE.appLive) return <a href={SITE.appUrl} className={className}>{children}</a>
  return <Link to="/app" className={className}>{children}</Link>
}
