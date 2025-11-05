import { SortingEngine } from './engines/sorting-engine.js';
import { PathfindingEngine } from './engines/pathfinding-engine.js';
import { PlaybackController } from './controller.js';
import { quickSort } from './algorithms/sorting/quicksort.js';
import { mergeSort } from './algorithms/sorting/mergesort.js';
import { aStar } from './algorithms/pathfinding/astar.js';
import { dijkstra } from './algorithms/pathfinding/dijkstra.js';

const state = {
    activeTab: 'sorting',
    activeAlgo: 'quicksort',
    isRunning: false,
    speed: 50,
    arraySize: 100,
    array: [],
    gridRows: 25,
    gridCols: 50,
    isDrawing: false,
};

// Engines and Controllers
let sortingEngine;
let pathfindingEngine;
let playbackController;

// DOM Elements
const tabs = document.querySelectorAll('.tab-btn[data-tab]');
const panels = {
    sorting: document.getElementById('controls-sorting'),
    pathfinding: document.getElementById('controls-pathfinding')
};

const randomizeBtn = document.getElementById('randomize-btn');
const randomizeWallsBtn = document.getElementById('randomize-walls-btn');
const clearGridBtn = document.getElementById('clear-grid-btn');
const playPauseBtn = document.getElementById('play-pause');
const stepForwardBtn = document.getElementById('step-forward');
const stepBackBtn = document.getElementById('step-back');
const speedInput = document.getElementById('anim-speed');
const arraySizeInput = document.getElementById('array-size');
const gridSizeInput = document.getElementById('grid-size');
const algoSelectSorting = document.getElementById('algo-select-sorting');
const algoSelectPathfinding = document.getElementById('algo-select-pathfinding');
const algoTitleOverlay = document.getElementById('algo-title-overlay');
const algoDescOverlay = document.getElementById('algo-desc-overlay');

function init() {
    console.log('AlgoVista: Initializing...');
    setupTabs();
    setupCanvas();
    setupSorting();
    setupPathfinding();
    setupControls();
    console.log('AlgoVista: Ready');
}

function setupSorting() {
    const canvas = document.getElementById('visual-canvas');
    if (!canvas) console.error('Canvas not found!');
    sortingEngine = new SortingEngine(canvas);
    generateNewArray();
}

function setupPathfinding() {
    const canvas = document.getElementById('visual-canvas');
    pathfindingEngine = new PathfindingEngine(canvas);

    canvas.addEventListener('mousedown', (e) => {
        if (state.activeTab !== 'pathfinding') return;
        state.isDrawing = true;
        handlePaint(e);
    });

    canvas.addEventListener('mousemove', (e) => {
        if (state.isDrawing) handlePaint(e);
    });

    window.addEventListener('mouseup', () => {
        state.isDrawing = false;
    });
}

function handlePaint(e) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const node = pathfindingEngine.getNodeAt(x, y);
    if (node) {
        pathfindingEngine.setNode(node.r, node.c, 'wall');
    }
}

function generateNewArray() {
    state.array = Array.from({ length: state.arraySize }, () => Math.floor(Math.random() * 500) + 10);
    sortingEngine.setArray(state.array);
}

function setupControls() {
    randomizeBtn.addEventListener('click', () => {
        console.log('Randomizing array');
        if (playbackController) playbackController.pause();
        playbackController = null;
        generateNewArray();
    });

    randomizeWallsBtn.addEventListener('click', () => {
        console.log('Randomizing walls');
        if (playbackController) playbackController.pause();
        playbackController = null;
        pathfindingEngine.initGrid(state.gridRows, state.gridCols);
        for (let r = 0; r < state.gridRows; r++) {
            for (let c = 0; c < state.gridCols; c++) {
                if (Math.random() < 0.3) pathfindingEngine.setNode(r, c, 'wall');
            }
        }
    });

    clearGridBtn.addEventListener('click', () => {
        console.log('Clearing grid');
        if (playbackController) playbackController.pause();
        playbackController = null;
        pathfindingEngine.initGrid(state.gridRows, state.gridCols);
    });

    algoSelectSorting.addEventListener('change', (e) => {
        state.activeAlgo = e.target.value;
        algoTitleOverlay.textContent = e.target.options[e.target.selectedIndex].text;
        if (playbackController) {
            playbackController.pause();
            playbackController = null;
            playPauseBtn.textContent = '▶';
        }
    });

    algoSelectPathfinding.addEventListener('change', (e) => {
        state.activeAlgo = e.target.value;
        algoTitleOverlay.textContent = e.target.options[e.target.selectedIndex].text;
        if (playbackController) {
            playbackController.pause();
            playbackController = null;
            playPauseBtn.textContent = '▶';
        }
    });

    playPauseBtn.addEventListener('click', () => {
        console.log('Play/Pause clicked');
        if (!playbackController) {
            let generator;
            let engine;

            if (state.activeTab === 'sorting') {
                generator = state.activeAlgo === 'quicksort' ? quickSort(state.array) : mergeSort(state.array);
                engine = sortingEngine;
            } else {
                generator = state.activeAlgo === 'astar' ?
                    aStar(pathfindingEngine.grid, pathfindingEngine.startNode, pathfindingEngine.endNode) :
                    dijkstra(pathfindingEngine.grid, pathfindingEngine.startNode, pathfindingEngine.endNode);
                engine = pathfindingEngine;
            }

            playbackController = new PlaybackController(engine, generator);
            playbackController.onStep = (step) => {
                if (step.message) {
                    algoDescOverlay.textContent = step.message;
                }
            };
            playbackController.speed = state.speed;
            playbackController.onComplete = () => {
                playPauseBtn.textContent = '▶';
                playbackController = null;
            };
        }

        if (playbackController.isPlaying) {
            playbackController.pause();
            playPauseBtn.textContent = '▶';
        } else {
            playbackController.play();
            playPauseBtn.textContent = '⏸';
        }
    });

    stepForwardBtn.addEventListener('click', () => {
        if (playbackController) playbackController.stepForward();
    });

    speedInput.addEventListener('input', (e) => {
        state.speed = parseInt(e.target.value);
        if (playbackController) playbackController.setSpeed(state.speed);
    });

    arraySizeInput.addEventListener('input', (e) => {
        state.arraySize = parseInt(e.target.value);
        generateNewArray();
    });

    gridSizeInput.addEventListener('input', (e) => {
        state.gridRows = parseInt(e.target.value);
        state.gridCols = Math.floor(state.gridRows * 2);
        pathfindingEngine.initGrid(state.gridRows, state.gridCols);
    });
}

function setupTabs() {
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            if (state.activeTab === target) return;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            Object.keys(panels).forEach(key => {
                panels[key].style.display = key === target ? 'block' : 'none';
            });

            state.activeTab = target;

            if (playbackController) {
                playbackController.pause();
                playbackController = null;
                playPauseBtn.textContent = '▶';
            }

            // Context switch
            if (target === 'sorting') {
                state.activeAlgo = algoSelectSorting.value;
                algoTitleOverlay.textContent = algoSelectSorting.options[algoSelectSorting.selectedIndex].text;
                sortingEngine.render();
            } else {
                state.activeAlgo = algoSelectPathfinding.value;
                algoTitleOverlay.textContent = algoSelectPathfinding.options[algoSelectPathfinding.selectedIndex].text;
                pathfindingEngine.initGrid(state.gridRows, state.gridCols);
            }
        });
    });
}

function setupCanvas() {
    const canvas = document.getElementById('visual-canvas');
    const container = canvas.parentElement;

    const resize = () => {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        if (state.activeTab === 'sorting' && sortingEngine) {
            sortingEngine.render();
        } else if (state.activeTab === 'pathfinding' && pathfindingEngine) {
            pathfindingEngine.calculateCellSize();
            pathfindingEngine.render();
        }
    };

    window.addEventListener('resize', resize);
    resize();
}

console.log('AlgoVista: Module loaded');
init();
