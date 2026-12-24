import React from "react";
import Popup from "../../ui/Popup/Popup";

interface HelpTextBonusContainerProps {
    onClose: () => void;
}

export const HelpTextBonusContainer: React.FC<HelpTextBonusContainerProps> = ({ onClose }) => {

    const helpTextContent = (
        <div>
            <h2>Erklärung der Sonderzahlungen</h2>
            <p>In dieser Anwendung werden verschiedene Sonderzahlungen wie Bonuszahlungen, Weihnachtsgeld, Urlaubsgeld und andere Zusatzleistungen auf das Gehalt angerechnet. Diese Berechnungen berücksichtigen spezifische Prozentsätze und Gehaltsdaten, um die Gesamtsumme korrekt zu berechnen.</p>

            <h3>1. Grundgehalt und Bonus</h3>
            <p>Das Grundgehalt wird basierend auf deiner Tarifgruppe und Region ermittelt. Zusätzlich wird ein prozentuales Leistungsentgeld zu diesem Gehalt berechnet:</p>
            <ul>
                <li>Leistungsentgeld Prozentsatz: Dynamisch basierend..</li>
                <li>Beispiel: Bei einem Gehalt von 3.000 EUR und einem Leistungsentgeld von 5% ergibt sich ein Bonus von 150 EUR, was zu einem Gesamtgehalt von 3.150 EUR führt.</li>
            </ul>

            <h3>2. Weihnachtsgeld</h3>
            <p>Das Weihnachtsgeld wird mit einem festgelegten Prozentsatz des Gehalts berechnet. Dieser Prozentsatz kann je nach Tarifvertrag und Unternehmen variieren:</p>
            <ul>
                <li>Weihnachtsgeld Prozentsatz: Dynamisch je nach Unternehmen.</li>
                <li>Beispiel: Bei einem Gehalt von 3.000 EUR und einem Weihnachtsgeld von 70% ergibt sich ein Weihnachtsgeld von 2.100 EUR.</li>
            </ul>

            <h3>3. Transformationsgeld</h3>
            <p>Das Transformationsgeld ist eine zusätzliche Zahlung, die einen festgelegten Prozentsatz des Gehalts ausmacht:</p>
            <ul>
                <li>Prozentsatz: 18,4%</li>
                <li>Beispiel: Bei einem Gehalt von 3.000 EUR ergibt sich ein Transformationsgeld von 552 EUR.</li>
            </ul>

            <h3>4. T-Zug A und T-Zug B</h3>
            <p>Diese zusätzlichen Zahlungen, auch bekannt als tarifliche Zusatzvergütungen, werden ebenfalls als prozentuale Boni berechnet. T-Zug A basierend auf ihr individuelles Monatsentgelt und T-Zug B basierend auf das Eckentgelts in ihrer Region.</p>
            <ul>
                <li>T-Zug A Prozentsatz: 27,5%</li>
                <li>T-Zug B Prozentsatz: 26,5% ab dem Tabellenjahr 2026 (davor 18,5%)</li>
                <li>Ab dem Tabellenjahr 2026 wird T-Zug B im Februar und das Transformationsgeld im Juli dargestellt.</li>
                <li>T-Zug B ab dem Tabellenjahr 2026: Grundlage ist das im Februar gültige Eckentgelt, also die Tabelle des Vorjahres (für 2026 die von der IG Metall veröffentlichten Beträge). Teilzeit-Beschäftigte erhalten ihn anteilig, Auszubildende 26,5% ihrer Ausbildungsvergütung.</li>
            </ul>

            <h3>5. Urlaubsgeld</h3>
            <p>Das Urlaubsgeld wird ebenfalls mit einem festgelegten Prozentsatz des Gehalts berechnet:</p>
            <ul>
                <li>Prozentsatz: 69%</li>
                <li>Beispiel: Bei einem Gehalt von 3.000 EUR ergibt sich ein Urlaubsgeld von 2.070 EUR.</li>
            </ul>

            <h3>6. Einmalzahlung 2027</h3>
            <p>Der Tarifabschluss vom November 2026 sieht für März 2027 eine Einmalzahlung von mindestens 150 EUR vor (bei Teilzeit anteilig). Je nach Nettoumsatzrendite des Unternehmens sind es 300 oder 450 EUR. Die App rechnet mit dem Mindestbetrag.</p>

            <h3>7. Gesamte Sonderzahlungen</h3>
            <p>Das Jahresgehalt mit allen Sonderzahlungen wird durch Addition des Grundgehalts, des Leistungsentgelds sowie der oben genannten Sonderzahlungen berechnet. Diese werden dann auf das Jahr verteilt. Der Jahreswert rechnet zwölf Monate mit der gewählten Tabelle, auch wenn diese erst ab April oder Mai gilt.</p>
            <ul>
                <li>Beispiel: Bei einem Gehalt von 3.000 EUR und allen Sonderzahlungen kann das Gesamtjahresgehalt signifikant ansteigen.</li>
            </ul>
        </div>
    );

    return (
        <Popup content={helpTextContent} onClose={onClose} />
    );
};

export default HelpTextBonusContainer;