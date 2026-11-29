### Project Structure
```
/hero-section-project
│
├── index.html
└── styles.css
```

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hero Section Example</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="hero">
        <div class="hero-content">
            <h1>Welcome to Our Website</h1>
            <p>Your journey to excellence starts here.</p>
            <a href="#learn-more" class="cta-button">Learn More</a>
        </div>
    </header>
</body>
</html>
```

### styles.css
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
}

.hero {
    background-image: url('https://via.placeholder.com/1920x1080'); /* Replace with your image URL */
    background-size: cover;
    background-position: center;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    text-align: center;
    position: relative;
}

.hero::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5); /* Dark overlay */
}

.hero-content {
    position: relative;
    z-index: 1;
}

h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

p {
    font-size: 1.25rem;
    margin-bottom: 2rem;
}

.cta-button {
    background-color: #ff5733;
    color: white;
    padding: 10px 20px;
    text-decoration: none;
    border-radius: 5px;
    transition: background-color 0.3s;
}

.cta-button:hover {
    background-color: #c70039;
}

/* Responsive Styles */
@media (max-width: 768px) {
    h1 {
        font-size: 2.5rem;
    }

    p {
        font-size: 1rem;
    }

    .cta-button {
        padding: 8px 16px;
    }
}
```

### Instructions to Run the Project
1. **Create the Project Structure**: Create a folder named `hero-section-project` and inside it, create two files: `index.html` and `styles.css`.

2. **Copy the Code**: Copy the HTML code into `index.html` and the CSS code into `styles.css`.

3. **Image URL**: The CSS uses a placeholder image URL. You can replace `https://via.placeholder.com/1920x1080` with the URL of your desired hero image.

4. **Open in Browser**: Open `index.html` in your web browser to see the hero section in action.

### Result
You should see a full-screen hero section with a background image, a title, a subtitle, and a call-to-action button. The text will be centered, and there will be a dark overlay on the image to enhance text readability. The design is responsive and will adjust for smaller screens.