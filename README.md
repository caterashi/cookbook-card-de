<img src="https://raw.githubusercontent.com/caterashi/cookbook-card-de/main/brand/icon.png" width="96" align="right" alt="">

# Cookbook Card (Deutsch)

Eine Dashboard-Karte für Home Assistant mit 2.094 Rezepten. Du trägst ein, was du im Vorrat hast, und siehst, was du kochen kannst. Dazu gibt es einen Wochenplan und eine Einkaufsliste, die sich selbst füllt.

> Diese Karte ist auf **Deutsch**. 🇬🇧 English version: [cookbook-card](https://github.com/caterashi/cookbook-card)

## Funktionen

- 2.094 Rezepte, davon 464 Desserts, mit Zutaten, Schritten und Kochzeit
- *Heute*: drei Vorschläge nach Vorrat, Kochzeit und Saison
- *Was kann ich kochen?* sortiert danach, wie wenig fehlt
- Einkaufsliste mit Mengen. Gleiche Zutaten aus mehreren Rezepten werden zusammengezählt
- Was du auf der Einkaufsliste abhakst, wandert von selbst in den Vorrat
- Etwas aufgebraucht? Ein Tippen setzt es vom Vorrat auf die Einkaufsliste, mit Rückgängig
- Wochenplan, der für alle geplanten Gerichte auf einmal einkauft
- Kochmodus mit großen Schritten, antippbaren Timern und einem Bildschirm, der anbleibt
- 1 bis 30 Portionen, Favoriten, Sterne, Notizen und *Schon gekocht*
- Eigene Rezepte aus einer JSON-Datei
- Für Tablet, Handy und Computer

## Installation

### Home Assistant Marketplace (ab 2026.11)

1. Unter **Einstellungen > Marketplace** ein eigenes Repository hinzufügen:
   `https://github.com/caterashi/cookbook-card-de`, Typ **Dashboard**.
2. **Cookbook Card (Deutsch)** öffnen und herunterladen.
3. Browser neu laden.

In älteren Versionen geht es genauso in HACS. Installiere nur eine der beiden Karten, die deutsche oder die englische: Beide heißen `custom:cookbook-card`.

### Von Hand

Alle Dateien aus `dist/` nach `config/www/cookbook-card/` kopieren und `/local/cookbook-card/cookbook-card-de.js` als Dashboard-Ressource vom Typ *JavaScript-Modul* eintragen. Die drei Dateien müssen im selben Ordner bleiben.

## Einrichten

Die Karte zu einem Dashboard hinzufügen. Am besten sieht sie in einer Ansicht vom Typ **Panel (eine Karte)** aus.

```yaml
type: custom:cookbook-card
shopping_list: todo.shopping_list
```

Das reicht für den Anfang. Damit alle Geräte denselben Vorrat, Wochenplan und dieselben Favoriten sehen, lege für jedes eine **lokale To-do-Liste** an (Seitenleiste **To-do-Listen > Liste erstellen**) und trage sie ein:

```yaml
type: custom:cookbook-card
shopping_list: todo.shopping_list
pantry: todo.vorrat
meal_plan: todo.wochenplan
favorites: todo.favoriten
```

## Optionen

| Option | Standard | Bedeutung |
| --- | --- | --- |
| `shopping_list` | `todo.shopping_list` | To-do-Liste für den Einkauf |
| `pantry` | – | To-do-Liste mit deinem Vorrat |
| `meal_plan` | – | To-do-Liste für den Wochenplan. Sie muss Fälligkeitsdaten können, wie eine lokale To-do-Liste |
| `favorites` | – | To-do-Liste für Favoriten, Sterne und Notizen |
| `recipes` | – | Adresse einer JSON-Datei mit eigenen Rezepten, z. B. `/local/meine-rezepte.json` |
| `builtin` | `true` | Mitgelieferte Rezepte zeigen |
| `photos` | `true` | Fotos von GitHub laden. Mit `false` oder ohne Internet zeichnet die Karte einen Teller |
| `auto_pantry` | `true` | Gekauftes von der Einkaufsliste in den Vorrat übernehmen, solange die Karte offen ist |
| `title` | – | Überschrift |
| `transparent` | `false` | Kein eigener Hintergrund, für Dashboards mit dunklem Hintergrundbild |
| `height` | ganze Ansicht | CSS-Höhe, z. B. `700px` |

Ohne Liste bleiben Vorrat, Wochenplan und Favoriten im Browser des Geräts.

## Eigene Rezepte

Die Datei ist eine Liste. Pflicht sind nur `n` und `ing`.

```json
[
  {
    "n": "Omas Palatschinken",
    "ing": [["Mehl", "250 g"], ["Milch", "500 ml"], ["Eier", "3"]],
    "text": ["Alles glatt verrühren.", "20 Minuten ruhen lassen.", "In Butter dünne Palatschinken backen."],
    "p": 4,
    "min": 40,
    "cat": "Breakfast",
    "img": "/local/palatschinken.jpg"
  }
]
```

`p` ist die Zahl der Portionen, `min` die Zeit in Minuten. `cat` ist eines von `Beef`, `Chicken`, `Pork`, `Lamb`, `Seafood`, `Pasta`, `Vegetarian`, `Vegan`, `Starter`, `Side`, `Breakfast`, `Dessert`, `Miscellaneous`.

## Entwicklung

Der Quelltext beider Karten liegt in [cookbook-card](https://github.com/caterashi/cookbook-card). Die Dateien hier entstehen dort mit `node build.mjs de ../cookbook-card-de`. Fehler und Wünsche bitte auch dort melden.

## Quellen und Lizenz

Rezepte und Fotos stammen aus dem [Koch-Wiki](https://www.kochwiki.org) und stehen unter [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Sie wurden automatisch umgewandelt und gekürzt. Kommt dir eine Menge oder Temperatur seltsam vor, sieh im Original nach, das bei jedem Rezept verlinkt ist. Mehr dazu: [LICENSE-REZEPTE.md](LICENSE-REZEPTE.md).

Der Code steht unter der [MIT-Lizenz](LICENSE).
