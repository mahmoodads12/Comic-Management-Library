import qrcode
import json

# Buchinformationen als JSON-Daten
book_info = {
    "title": "Der Herr der Ringe",
    "author": "J.R.R. Tolkien",
    "category": "Fantasy",
    "description": "Ein episches Fantasy-Abenteuer",
    "published_date": "1954-07-29",
    "img_url": "data:image/png;base64,...",
    "pdf_url": "data:application/pdf;base64,..."
}

# JSON-Daten erstellen
json_data = json.dumps(book_info)

# QR-Code generieren
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_L,
    box_size=10,
    border=4,
)
qr.add_data(json_data)
qr.make(fit=True)

# QR-Code-Bild erstellen
img = qr.make_image(fill_color="black", back_color="white")

# QR-Code-Bild speichern
qr_code_filename = "json_qr.png"
img.save(qr_code_filename)

print(f"QR-Code erstellt und als '{qr_code_filename}' gespeichert.")
