# A-Frame 3D Website

This project is a simple 3D website built using A-Frame, a web framework for building virtual reality experiences.

## Project Structure

```
aframe-3d-website
├── public
│   └── index.html          # Main HTML entry point
├── src
│   ├── scenes
│   │   └── main-scene.html # Defines the main 3D scene
│   ├── components
│   │   └── rotate.js       # Custom A-Frame component for rotation
│   ├── scripts
│   │   └── app.js          # Initializes the application
│   └── styles
│       └── main.css        # CSS styles for the website
├── package.json             # npm configuration file
├── .gitignore               # Files to ignore in version control
└── README.md                # Project documentation
```

## Getting Started

To get started with this project, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd aframe-3d-website
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   You can use a local server to serve the `public/index.html` file. For example, you can use `http-server` or any other static file server.

4. **Open your browser**:
   Navigate to `http://localhost:8080` (or the port your server is running on) to view the 3D website.

## Usage

This project showcases a basic 3D scene using A-Frame. You can modify the `src/scenes/main-scene.html` file to add more entities, components, and assets to enhance the experience.

## Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the project.