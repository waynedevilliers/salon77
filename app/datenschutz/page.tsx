import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/structured-data';
import { pageMetadata } from '@/lib/metadata';
import BackButton from '@/components/BackButton';
import EmailLink from '@/components/EmailLink';
import { site } from '@/content/site';

export const metadata = pageMetadata({
  title: 'Datenschutz | Salon77 - Würzburger Künstlerinitiative',
  description: 'Datenschutzerklärung von Salon77',
  path: '/datenschutz',
});

export default function Datenschutz() {
  return (
    <div className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd('/datenschutz')} />
      <div className="flex-1">
        <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20">
          <h1 className="page-title" style={{ color: 'var(--color-text)' }}>
            Datenschutz
          </h1>

          <div
            className="space-y-8"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Verantwortliche Stelle
              </h2>
              <p className="mb-2">
                Verantwortliche Stelle im Sinne der Datenschutzgesetze,
                insbesondere der EU-Datenschutzgrundverordnung (DSGVO), ist:
              </p>
              <p className="mb-2 font-semibold">
                Salon77 | Würzburger Künstlerinitiative e.V.
              </p>
              <p className="mb-2">
                {site.address.street} | {site.address.postalCode}{' '}
                {site.address.city}
              </p>
              <p className="mb-2">
                Amtsgericht Würzburg - Registergericht - VR 755
              </p>
              <p className="mb-2">Tel: {site.phone} (Vorstand)</p>
              <p className="mb-6">
                E-Mail: <EmailLink address={site.email} />
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Ihre Betroffenenrechte
              </h2>
              <p className="mb-4">
                Unter den angegebenen Kontaktdaten unseres
                Datenschutzbeauftragten können Sie jederzeit folgende Rechte
                ausüben:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>
                  Auskunft über Ihre bei uns gespeicherten Daten und deren
                  Verarbeitung
                </li>
                <li>Berichtigung unrichtiger personenbezogener Daten</li>
                <li>Löschung Ihrer bei uns gespeicherten Daten</li>
                <li>
                  Einschränkung der Datenverarbeitung, sofern wir Ihre Daten
                  aufgrund gesetzlicher Pflichten noch nicht löschen dürfen
                </li>
                <li>
                  Widerspruch gegen die Verarbeitung Ihrer Daten bei uns und
                </li>
                <li>
                  Datenübertragbarkeit, sofern Sie in die Datenverarbeitung
                  eingewilligt haben oder einen Vertrag mit uns abgeschlossen
                  haben
                </li>
              </ul>
              <p className="mb-6">
                Sofern Sie uns eine Einwilligung erteilt haben, können Sie diese
                jederzeit mit Wirkung für die Zukunft widerrufen.
              </p>
              <p className="mb-6">
                Sie können sich jederzeit mit einer Beschwerde an die für Sie
                zuständige Aufsichtsbehörde wenden. Ihre zuständige
                Aufsichtsbehörde richtet sich nach dem Bundesland Ihres
                Wohnsitzes, Ihrer Arbeit oder der mutmaßlichen Verletzung. Eine
                Liste der Aufsichtsbehörden (für den nichtöffentlichen Bereich)
                mit Anschrift finden Sie unter:{' '}
                <a
                  href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:opacity-75"
                  style={{ color: 'var(--color-sage-text)' }}
                >
                  https://www.bfdi.bund.de
                </a>
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Zwecke der Datenverarbeitung
              </h2>
              <p className="mb-4">
                Wir verarbeiten Ihre personenbezogenen Daten nur zu den in
                dieser Datenschutzerklärung genannten Zwecken. Eine Übermittlung
                Ihrer persönlichen Daten an Dritte zu anderen als den genannten
                Zwecken findet nicht statt. Wir geben Ihre persönlichen Daten
                nur an Dritte weiter, wenn:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>Sie Ihre ausdrückliche Einwilligung dazu erteilt haben</li>
                <li>
                  die Verarbeitung zur Abwicklung eines Vertrags mit Ihnen
                  erforderlich ist
                </li>
                <li>
                  die Verarbeitung zur Erfüllung einer rechtlichen Verpflichtung
                  erforderlich ist
                </li>
                <li>
                  die Verarbeitung zur Wahrung berechtigter Interessen
                  erforderlich ist und kein Grund zur Annahme besteht, dass Sie
                  ein überwiegendes schutzwürdiges Interesse an der
                  Nichtweitergabe Ihrer Daten haben
                </li>
              </ul>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Löschung bzw. Sperrung der Daten
              </h2>
              <p className="mb-6">
                Wir halten uns an die Grundsätze der Datenvermeidung und
                Datensparsamkeit. Wir speichern Ihre personenbezogenen Daten
                daher nur so lange, wie dies zur Erreichung der hier genannten
                Zwecke erforderlich ist oder wie es die vom Gesetzgeber
                vorgesehenen vielfältigen Speicherfristen vorsehen. Nach
                Fortfall des jeweiligen Zweckes bzw. Ablauf dieser Fristen
                werden die entsprechenden Daten routinemäßig und entsprechend
                den gesetzlichen Vorschriften gesperrt oder gelöscht.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Erfassung allgemeiner Informationen beim Besuch unserer Website
              </h2>
              <p className="mb-4">
                Wenn Sie auf unsere Website zugreifen, werden automatisch
                Informationen allgemeiner Natur erfasst. Diese Informationen
                (Server-Logfiles) beinhalten etwa Ihre IP-Adresse, die Art des
                Webbrowsers, das verwendete Betriebssystem, den Domainnamen
                Ihres Internet-Service-Providers und ähnliches.
              </p>
              <p className="mb-4">
                Diese Informationen sind technisch notwendig, um von Ihnen
                angeforderte Inhalte von Webseiten korrekt auszuliefern und
                fallen bei Nutzung des Internets zwingend an. Sie werden
                insbesondere zu folgenden Zwecken verarbeitet:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>
                  Sicherstellung eines problemlosen Verbindungsaufbaus der
                  Website
                </li>
                <li>
                  Sicherstellung einer reibungslosen Nutzung unserer Website
                </li>
                <li>Auswertung der Systemsicherheit und -stabilität sowie</li>
                <li>zu weiteren administrativen Zwecken</li>
              </ul>
              <p className="mb-4">
                Die Verarbeitung Ihrer personenbezogenen Daten basiert auf
                unserem berechtigten Interesse aus den vorgenannten Zwecken zur
                Datenerhebung (Art. 6 Abs. 1 lit. f DSGVO). Wir verwenden Ihre
                Daten nicht, um Rückschlüsse auf Ihre Person zu ziehen.
                Empfänger der Daten sind nur die verantwortliche Stelle und ggf.
                Auftragsverarbeiter.
              </p>
              <p className="mb-6">
                Informationen dieser Art werden von uns ggfs. in anonymisierter
                Form statistisch ausgewertet, um unseren Internetauftritt und
                die dahinterstehende Technik zu optimieren.
              </p>
            </section>

            {/* TODO(client): name the hosting provider once it is chosen. */}
            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Hosting
              </h2>
              <p className="mb-6">
                Unsere Website wird bei einem externen Dienstleister (Hoster)
                betrieben. Die beim Besuch der Website anfallenden Daten, etwa
                die Server-Logfiles und die über das Anmeldeformular gesendeten
                Angaben, werden auf dessen Servern verarbeitet. Mit dem Hoster
                besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO).
                Rechtsgrundlage ist unser berechtigtes Interesse an einer
                sicheren und zuverlässigen Bereitstellung der Website (Art. 6
                Abs. 1 lit. f DSGVO).
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Kontakt per E-Mail oder Telefon
              </h2>
              <p className="mb-6">
                Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten
                wir Ihre Angaben (zum Beispiel Name, E-Mail-Adresse,
                Telefonnummer und Ihre Nachricht), um Ihre Anfrage zu
                beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO,
                wenn Ihre Anfrage mit einem Vertrag oder dessen Anbahnung
                zusammenhängt, sonst unser berechtigtes Interesse an der
                Beantwortung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO). Wir
                löschen Ihre Angaben, wenn Ihre Anfrage erledigt ist und keine
                gesetzlichen Aufbewahrungspflichten entgegenstehen.
              </p>
            </section>

            {/* TODO(client): confirm that kmm@salon77.de deletes registrations at the latest three months after each market (proposal). */}
            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Anmeldeformular Klein-Montmartre
              </h2>
              <p className="mb-4">
                Für die Anmeldung als Ausstellerin oder Aussteller beim
                Kunsthandwerkermarkt Klein-Montmartre bieten wir ein
                Online-Formular an. Dabei verarbeiten wir folgende Angaben:
                Vorname, Nachname, Adresse, E-Mail-Adresse, Telefonnummer, die
                benötigte Fläche und die Beschreibung dessen, was Sie
                präsentieren oder verkaufen möchten.
              </p>
              <p className="mb-4">
                Wir nutzen diese Angaben, um Ihre Anmeldung zu bearbeiten, die
                Standplätze zu planen und Sie zum Markt zu kontaktieren.
                Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung
                vorvertraglicher Maßnahmen und Vertragserfüllung). Ohne diese
                Angaben können wir Ihre Anmeldung nicht bearbeiten.
              </p>
              <p className="mb-4">
                Ihre Anmeldung wird uns als E-Mail zugestellt. Für den Versand
                nutzen wir den Dienst Resend der Plus Five Five, Inc., 2261
                Market Street #5039, San Francisco, CA 94114, USA, als
                Auftragsverarbeiter. Die E-Mails werden aus der EU (Irland)
                versendet; gespeichert und verarbeitet werden die Daten bei
                Resend jedoch in den USA. Die Übermittlung in die USA erfolgt
                auf Grundlage der Standardvertragsklauseln der EU-Kommission;
                zusätzlich ist Resend nach dem EU-US Data Privacy Framework
                zertifiziert. Mit Resend besteht ein Vertrag zur
                Auftragsverarbeitung (Art. 28 DSGVO). Resend speichert die
                versendeten E-Mails und die zugehörigen Protokolle 30 Tage und
                löscht sie danach automatisch.
              </p>
              <p className="mb-4">
                Zum Schutz vor Missbrauch verarbeiten wir beim Absenden des
                Formulars kurzzeitig Ihre IP-Adresse, um zu viele Anfragen in
                kurzer Zeit zu begrenzen. Sie wird nur im Arbeitsspeicher des
                Servers gehalten, nicht in Dateien oder Datenbanken gespeichert,
                nach 15 Minuten nicht mehr berücksichtigt und spätestens beim
                Neustart des Servers gelöscht. Rechtsgrundlage ist unser
                berechtigtes Interesse an einem sicheren Betrieb des Formulars
                (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
              <p className="mb-6">
                Die Anmeldung erreicht uns im Postfach kmm@salon77.de, das bei
                der DomainFactory GmbH als Auftragsverarbeiter betrieben wird.
                Wir löschen die E-Mail mit Ihrer Anmeldung spätestens drei
                Monate nach dem jeweiligen Markt, sofern keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Google Maps
              </h2>
              <p className="mb-4">
                Auf unserer Website können Sie eine Karte von Google Maps
                anzeigen. Anbieter ist die Google Ireland Limited, Gordon House,
                Barrow Street, Dublin 4, Irland. Die Karte wird erst geladen,
                wenn Sie auf „Karte laden“ klicken. Vorher wird keine Verbindung
                zu Google hergestellt.
              </p>
              <p className="mb-4">
                Nach dem Klick werden Daten, unter anderem Ihre IP-Adresse, an
                Server von Google übertragen und dort verarbeitet. Dabei können
                Daten auch an die Google LLC in den USA übermittelt werden.
                Google ist nach dem EU-US Data Privacy Framework zertifiziert.
                Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6
                Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können sie
                jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie die
                Seite neu laden. Ihre Wahl wird nicht gespeichert: Beim nächsten
                Besuch wird die Karte erst nach einem erneuten Klick geladen.
              </p>
              <p className="mb-6">
                Weitere Informationen finden Sie in der Datenschutzerklärung von
                Google:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:opacity-75"
                  style={{ color: 'var(--color-sage-text)' }}
                >
                  https://policies.google.com/privacy
                </a>
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Schriftarten
              </h2>
              <p className="mb-6">
                Die Schriftarten auf unserer Website werden von unserem eigenen
                Server geladen. Dabei wird keine Verbindung zu Servern Dritter,
                etwa Google Fonts, hergestellt.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Cookies
              </h2>
              <p className="mb-4">
                Unsere Website verwendet keine Cookies und speichert keine Daten
                in Ihrem Browser.
              </p>
              <p className="mb-4">
                Wenn Sie die Karte von Google Maps laden, kann Google eigene
                Cookies setzen. Einzelheiten dazu finden Sie im Abschnitt
                „Google Maps“.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                SSL-Verschlüsselung
              </h2>
              <p className="mb-6">
                Um die Sicherheit Ihrer Daten bei der Übertragung zu schützen,
                verwenden wir dem aktuellen Stand der Technik entsprechende
                Verschlüsselungsverfahren (z. B. SSL) über HTTPS.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Änderung unserer Datenschutzbestimmungen
              </h2>
              <p className="mb-6">
                Wir behalten uns vor, diese Datenschutzerklärung anzupassen,
                damit sie stets den aktuellen rechtlichen Anforderungen
                entspricht oder um Änderungen unserer Leistungen in der
                Datenschutzerklärung umzusetzen, z.B. bei der Einführung neuer
                Services. Für Ihren erneuten Besuch gilt dann die neue
                Datenschutzerklärung.
              </p>
            </section>

            <section>
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: 'var(--color-accent-text)' }}
              >
                Fragen zum Datenschutz
              </h2>
              <p className="mb-6">
                Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte
                eine E-Mail oder wenden Sie sich direkt an die für den
                Datenschutz verantwortliche Person in unserer Organisation:
              </p>
              <p className="mb-6">
                <EmailLink address="datenschutz@salon77.de" />
              </p>
            </section>

            <section className="pt-8 border-t border-gray-200 mt-12">
              <BackButton />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
