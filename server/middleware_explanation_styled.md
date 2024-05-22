
# Middleware Erklärung

## Was ist Middleware?

Middleware ist ein Begriff, der in der Webentwicklung verwendet wird, um eine Reihe von Funktionen zu beschreiben, die in einer HTTP-Anfrage-/Antwort-Pipeline zwischen dem Empfang einer Anfrage und dem Senden einer Antwort aufgerufen werden. Middleware kann verschiedene Aufgaben erledigen, wie z.B. das Parsen von JSON-Daten, das Überprüfen der Authentifizierung, das Protokollieren von Anfragen oder das Behandeln von Fehlern.

## Wie funktioniert Middleware?

Middleware-Funktionen sind einfach JavaScript-Funktionen, die Zugriff auf das Anforderungsobjekt (`req`), das Antwortobjekt (`res`) und die nächste Middleware-Funktion in der Pipeline haben. Sie können die Anfrage und die Antwort ändern und entscheiden, ob sie die Anfrage an die nächste Middleware-Funktion weitergeben oder die Antwort sofort zurückgeben.

Hier ist ein grundlegendes Beispiel für Middleware in einer Express-Anwendung:

```javascript
const express = require('express');
const app = express();

// Einfache Middleware, die bei jeder Anfrage aufgerufen wird
app.use((req, res, next) => {
    console.log(\`\${req.method} \${req.url}\`);
    next(); // Ruft die nächste Middleware-Funktion auf
});

// Route, die eine Antwort sendet
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Server starten
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
```

In diesem Beispiel gibt es eine Middleware, die jede eingehende Anfrage protokolliert. Die `next()`-Funktion wird aufgerufen, um die Anfrage an die nächste Middleware-Funktion oder Route-Handler weiterzugeben.

## Middleware in deinem Code

Schauen wir uns die Middleware in deinem Code an:

### JSON-Parser Middleware

```javascript
app.use(express.json());
```

Diese Middleware analysiert den JSON-Text des Anfragetexts und stellt die resultierenden Objekte als `req.body` zur Verfügung. Das ist nützlich, wenn du JSON-Daten von der Client-Seite empfängst.

### Authentifizierungs-Middleware

```javascript
const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization'); // Token aus dem Header extrahieren
    if (!token) return res.status(401).send('Access Denied'); // Wenn kein Token, Zugriff verweigern
    
    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET); // Token verifizieren
        req.user = verified; // Verifizierten Benutzer in der Anfrage speichern
        next(); // Nächste Middleware aufrufen
    } catch (err) {
        res.status(400).send('Invalid Token'); // Bei ungültigem Token Fehlermeldung senden
    }
};
```

Diese Middleware überprüft, ob ein gültiger JWT-Token im `Authorization`-Header der Anfrage vorhanden ist. 

- **Token aus dem Header extrahieren:** `const token = req.header('Authorization');`
- **Token prüfen:** Wenn kein Token vorhanden ist, wird der Zugriff verweigert (`return res.status(401).send('Access Denied');`).
- **Token verifizieren:** Wenn ein Token vorhanden ist, wird versucht, diesen zu verifizieren (`const verified = jwt.verify(token, process.env.JWT_SECRET);`).
- **Benutzer speichern:** Wenn die Verifizierung erfolgreich ist, wird der Benutzer in `req.user` gespeichert und die Anfrage wird an die nächste Middleware oder Route-Handler weitergegeben (`next();`).
- **Fehlerbehandlung:** Wenn der Token ungültig ist, wird eine Fehlermeldung gesendet (`res.status(400).send('Invalid Token');`).

## Warum Middleware verwenden?

Middleware ist sehr nützlich, um wiederverwendbare Funktionen zu erstellen, die in der Anforderungs-/Antwort-Pipeline verwendet werden können. Sie ermöglicht es dir, Anfragen zu bearbeiten, bevor sie deine eigentlichen Route-Handler erreichen, und Antworten zu modifizieren, bevor sie an den Client gesendet werden. Dies macht deinen Code modularer und einfacher zu verwalten.

<style>
    body {
        background-color: #2D2D2D;
        color: #E0FFFF;
        font-family: Arial, sans-serif;
    }
    h1, h2, h3, h4, h5, h6 {
        color: #40E0D0;
    }
    code {
        background-color: #1E1E1E;
        color: #00FFFF;
        padding: 2px 4px;
        border-radius: 4px;
    }
    pre code {
        display: block;
        padding: 10px;
    }
</style>
