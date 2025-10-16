from PIL import Image, ImageOps

def process_uploaded_image(file):
    """
    This is where the actual image processing happens.
    - file: image file from the request
    - returns: processed PIL Image

    You can later replace this logic with:
    - CNN output overlay
    - Grad-CAM
    - Object detection
    - Segmentation mask, etc.
    """
    img = Image.open(file.stream)

    # Example: convert to grayscale and invert
    img_gray = ImageOps.grayscale(img)
    img_processed = ImageOps.invert(img_gray)

    return img_processed
