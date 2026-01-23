from PIL import Image

def get_dominant_color(image_path):
    try:
        img = Image.open(image_path)
        img = img.resize((1, 1))
        color = img.getpixel((0, 0))
        
        # If RGBA, ignore alpha for now or assume opaque
        if isinstance(color, int):
             # Grayscale
             return '#{:02x}{:02x}{:02x}'.format(color, color, color)
             
        r, g, b = color[:3]
        return '#{:02x}{:02x}{:02x}'.format(r, g, b)
    except Exception as e:
        return str(e)

print(get_dominant_color('/home/samir/.gemini/antigravity/brain/3e7e0513-1793-4e51-818c-e4b302625fe0/uploaded_image_1_1769203915202.png'))
