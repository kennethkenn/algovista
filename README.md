# ⚡ AlgoVista | Algorithm Visualizer

AlgoVista is a high-performance, interactive educational tool designed to bring abstract algorithms to life. Featuring a premium **Cyber-Neon** aesthetic, it provides real-time visualizations for sorting and pathfinding algorithms with precise control over execution.

![AlgoVista Preview](images/search.png)

## ✨ Features

-   **Dual Visualization Engines**:
    -   **Sorting**: Dynamic array bars with glassmorphic effects and real-time swap/comparison highlights.
    -   **Pathfinding**: Interactive grid system with wall painting and smart path reconstruction.
-   **Advanced Algorithms**:
    -   **Sorting**: QuickSort (Pivot-based) and MergeSort (Divide & Conquer).
    -   **Pathfinding**: A* Search (Heuristic-based) and Dijkstra's (Shortest Path).
-   **Interactive Controls**:
    -   Variable animation speed (1ms to 1s delay).
    -   Customizable input sizes (Array length & Grid density).
    -   Randomized generation for both arrays and pathfinding mazes.
-   **Premium UI/UX**:
    -   Glassmorphic sidebar and overlays.
    -   Neon Slate / Cyber Mint / Deep Ember color palette.
    -   Real-time complexity metrics and step-by-step logic explanations.

## 🚀 Getting Started

### Prerequisites

You need a modern web browser and a local web server (to handle ES Modules).

### Running Locally

1.  **Clone the project**:
    ```bash
    git clone https://github.com/your-username/algovista.git
    cd algovista
    ```

2.  **Serve the files**:
    Using `npx` (requires Node.js):
    ```bash
    npx serve .
    ```
    *Alternatively, use the "Live Server" extension in VS Code.*

3.  **Open in Browser**:
    Navigate to `http://localhost:3000`.

## 🛠️ Technology Stack

-   **Logic**: Vanilla JavaScript (ES6+ Modules)
-   **Rendering**: HTML5 Canvas API
-   **Styling**: Modern CSS (Variables, Flexbox, Backdrop-filters)
-   **Typography**: Google Fonts (Outfit)

## 📂 Project Structure

```text
├── index.html          # Core layout and UI containers
├── index.css           # Premium design system and animations
├── js/
│   ├── app.js          # Main application orchestrator
│   ├── controller.js   # Playback and timing logic
│   ├── engines/        # Canvas rendering logic (Sorting/Pathfinding)
│   └── algorithms/     # Algorithm implementations with step tracking
└── package.json        # Build scripts and dependencies
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---