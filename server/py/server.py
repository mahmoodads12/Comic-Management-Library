from flask import Flask, request, jsonify, send_from_directory # type: ignore
import os
from werkzeug.utils import secure_filename # type: ignore
from pdf_converter import PdfConverter
import qrcode # type: ignore
import json

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
OUTPUT_FOLDER = 'output'
QR_FOLDER = 'public/qr_codes'  # Changed to be publicly accessible
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['OUTPUT_FOLDER'] = OUTPUT_FOLDER
app.config['QR_FOLDER'] = QR_FOLDER

@app.route('/upload', methods=['POST'])
def upload_file():
    data = request.get_json()
    pdf_path = data.get('pdf_path')
    output_folder = data.get('output_folder')

    if not pdf_path or not output_folder:
        return jsonify({'error': 'Invalid input data'})

    try:
        converter = PdfConverter(pdf_path, output_folder+"/img")
        image_files = converter.convert()
        image_urls = [os.path.join(output_folder, os.path.basename(img)) for img in image_files]
        return jsonify({'images': image_urls})
    except Exception as e:
        return jsonify({'error': str(e)})

@app.route('/generate_qr', methods=['POST'])
def generate_qr():
    data = request.get_json()
    qr_data = data.get('data')
    qr_filename = data.get('filename')

    if not qr_data or not qr_filename:
        return jsonify({'error': 'Invalid input data'})

    try:
        qr_path = os.path.join(app.config['QR_FOLDER'], secure_filename(qr_filename))
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        qr.add_data(json.dumps(qr_data))  # Convert data to JSON string
        qr.make(fit=True)
        img = qr.make_image(fill_color="black", back_color="white")
        if not os.path.exists(app.config['QR_FOLDER']):
            os.makedirs(app.config['QR_FOLDER'])
        img.save(qr_path)
        return jsonify({'qr_code_path': qr_path})
    except Exception as e:
        return jsonify({'error': str(e)})

@app.route('/qr_codes/<path:filename>', methods=['GET'])
def serve_qr_code(filename):
    return send_from_directory(app.config['QR_FOLDER'], filename)

if __name__ == '__main__':
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    if not os.path.exists(OUTPUT_FOLDER):
        os.makedirs(OUTPUT_FOLDER)
    if not os.path.exists(QR_FOLDER):
        os.makedirs(QR_FOLDER)
    app.run(debug=True, host='0.0.0.0', port=5000)
