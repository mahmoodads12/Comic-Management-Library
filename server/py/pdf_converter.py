import os
from pdf2image import convert_from_path

class PdfConverter:
    def __init__(self, pdf_path, output_folder):
        self.pdf_path = pdf_path
        self.output_folder = output_folder

    def convert(self):
        if not os.path.exists(self.output_folder):
            os.makedirs(self.output_folder)

        images = convert_from_path(self.pdf_path, dpi=300)
        image_files = []
        for i, image in enumerate(images):
            image_file = os.path.join(self.output_folder, f"page-{i + 1}.png")
            image.save(image_file, 'PNG')
            image_files.append(image_file)
        return image_files
