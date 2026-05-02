# MMM-CatPictures

Ein MagicMirror-Modul, das in regelmäßigen Abständen ein zufälliges Katzenbild von [TheCatAPI](https://thecatapi.com) anzeigt.

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/DEIN-USERNAME/MMM-CatPictures.git
cd MMM-CatPictures
npm install
```

## Konfiguration

In `~/MagicMirror/config/config.js` in das `modules`-Array einfügen:

```js
{
    module: "MMM-CatPictures",
    position: "top_right",
    config: {
        apiKey: "DEIN_API_KEY",
        width: 300,
        height: 300,
        updateInterval: 60000,
        showBreedInfo: true
    }
}
```

## Optionen

| Option | Typ | Standard | Beschreibung |
|---|---|---|---|
| `apiKey` | string | `""` | API-Key von thecatapi.com (**erforderlich**) |
| `width` | integer | `300` | Breite des Bildes in Pixeln |
| `height` | integer | `300` | Höhe des Bildes in Pixeln |
| `updateInterval` | integer | `60000` | Aktualisierungsintervall in Millisekunden |
| `animationSpeed` | integer | `1000` | Überblendgeschwindigkeit in Millisekunden |
| `showBreedInfo` | boolean | `false` | Zeigt den Rassenamen unter dem Bild an |

## API-Key

Den kostenlosen API-Key unter [https://thecatapi.com](https://thecatapi.com) registrieren und in der Konfiguration eintragen.
