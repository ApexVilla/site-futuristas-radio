import cv2
import numpy as np
from sklearn.cluster import KMeans

def get_dominant_color(image_path):
    try:
        # Read image
        img = cv2.imread(image_path)
        if img is None:
            return "Error: Could not read image"
            
        # Convert to RGB
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        
        # Reshape to list of pixels
        pixels = img.reshape(-1, 3)
        
        # Use simple mean for single color image, or KMeans for dominant
        # Assuming the image is mostly the color
        mean_color = np.mean(pixels, axis=0)
        
        # Convert to hex
        hex_color = '#{:02x}{:02x}{:02x}'.format(
            int(mean_color[0]), 
            int(mean_color[1]), 
            int(mean_color[2])
        )
        
        return hex_color
    except Exception as e:
        return str(e)

print(get_dominant_color('/home/samir/.gemini/antigravity/brain/3e7e0513-1793-4e51-818c-e4b302625fe0/uploaded_image_1_1769203915202.png'))
