from flask import Flask, request, jsonify
import os
from werkzeug.utils import secure_filename
from pdf_converter import PdfConverter

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
OUTPUT_FOLDER = 'output'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['OUTPUT_FOLDER'] = OUTPUT_FOLDER

@app.route('/upload', methods=['POST'])
def upload_file():
    data = request.get_json()
    pdf_path = data.get('pdf_path')
    output_folder = data.get('output_folder')

    if not pdf_path or not output_folder:
        return jsonify({'error': 'Invalid input data'})

    try:
        converter = PdfConverter(pdf_path, output_folder)
        image_files = converter.convert()
        image_urls = [os.path.join(output_folder, os.path.basename(img)) for img in image_files]
        return jsonify({'images': image_urls})
    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == '__main__':
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    if not os.path.exists(OUTPUT_FOLDER):
        os.makedirs(OUTPUT_FOLDER)
    app.run(debug=True, host='0.0.0.0', port=5000)
