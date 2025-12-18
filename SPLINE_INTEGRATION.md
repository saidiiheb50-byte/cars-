# Spline 3D Integration Guide

## Overview
Your website now supports both 2D image rotation and Spline 3D models. When you click on a car image, the system will automatically check if a Spline model is available and use it, otherwise it falls back to the 2D image rotation.

## How to Add Spline Models

### Step 1: Create/Export Your Spline Model
1. Go to [Spline](https://spline.design/)
2. Create or import your 3D car model
3. Export/Publish your model to get a URL
4. Copy the Spline URL (it should look like: `https://prod.spline.design/...`)

### Step 2: Add the URL to Your Code
Open `assets/js/main.js` and find the `splineModels` object (around line 117):

```javascript
const splineModels = {
  'gas10.png': '', // Ferrari - Add your Spline URL here
  'gas4.png': '',  // Lamborghini Aventador - Add your Spline URL here
  'gas5.png': '',  // Lamborghini Centenario - Add your Spline URL here
  // ... etc
};
```

### Step 3: Add Your Spline URLs
Replace the empty strings with your Spline model URLs:

```javascript
const splineModels = {
  'gas10.png': 'https://prod.spline.design/your-ferrari-model-url',
  'gas4.png': 'https://prod.spline.design/your-lamborghini-model-url',
  // ... etc
};
```

## How It Works

1. **User clicks on a car image** → System checks if a Spline URL exists for that image
2. **If Spline URL exists** → Loads the 3D Spline model in the viewer
3. **If no Spline URL** → Falls back to 2D image rotation (current behavior)

## Image to Model Mapping

- `gas10.png` → Ferrari Laferrari
- `gas4.png` → Lamborghini Aventador S LP 740-4
- `gas5.png` → Lamborghini Centenario LP 770-4
- `gas11.png` → McLaren 720s spider
- `gas8.png` → Mercedes AMG GT SPECIAL
- `hybrid1.png` → BMW I8
- `gas7.png` → Mercedes AMG GT 63E
- `gas3.png` → Chevrolet Corvette
- `gas2.png` → Audi R8 Spyder V10

## Features

✅ Automatic fallback to 2D images if no Spline model  
✅ Full-screen 3D viewer  
✅ Interactive rotation and zoom (handled by Spline)  
✅ Mobile responsive  
✅ Easy to add/remove models

## Testing

1. Add a Spline URL to one of the car images
2. Refresh your browser (Ctrl + Shift + R)
3. Click on that car image
4. You should see the 3D Spline model instead of the 2D image

## Notes

- Spline models load dynamically when clicked
- The viewer automatically switches between Spline and 2D modes
- All existing functionality (close button, escape key, overlay click) works with both modes







