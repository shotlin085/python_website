document.addEventListener("DOMContentLoaded", () => {
    // UI Elements
    const arrayContainer = document.getElementById("array-container");
    const generateArrayBtn = document.getElementById("generateArray");
    const arraySizeInput = document.getElementById("arraySize");
    const bubbleSortBtn = document.getElementById("bubbleSort");
    const insertionSortBtn = document.getElementById("insertionSort");
    const selectionSortBtn = document.getElementById("selectionSort");

    // Modal Elements
    const modal = document.getElementById("infoModal");
    const showModalBtn = document.getElementById("showModalBtn");
    const closeBtn = document.querySelector(".close-btn");
    const closeModalBtn = document.getElementById("closeModalBtn");

    let array = [];
    let isSorting = false;

    // --- Modal Logic ---
    const openModal = () => {
        modal.style.display = "flex";
        setTimeout(() => modal.classList.add("show"), 10);
    };

    const closeModal = () => {
        modal.classList.remove("show");
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    };

    // Auto-show modal on load
    setTimeout(openModal, 1000);

    showModalBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener("click", closeModal);
    closeModalBtn.addEventListener("click", closeModal);

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- Visualizer Logic ---
    
    // Generate Random Array
    function generateArray(size) {
        if (isSorting) return;
        arrayContainer.innerHTML = "";
        array = [];
        for (let i = 0; i < size; i++) {
            // Random value between 10 and 100
            const value = Math.floor(Math.random() * 90) + 10;
            array.push(value);
            
            const bar = document.createElement("div");
            bar.classList.add("array-bar");
            bar.style.height = `${value}%`;
            arrayContainer.appendChild(bar);
        }
    }

    // Delay helper for animation
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Toggle button state
    function toggleButtons(disabled) {
        generateArrayBtn.disabled = disabled;
        arraySizeInput.disabled = disabled;
        bubbleSortBtn.disabled = disabled;
        insertionSortBtn.disabled = disabled;
        selectionSortBtn.disabled = disabled;
        
        const opacity = disabled ? 0.5 : 1;
        generateArrayBtn.style.opacity = opacity;
        arraySizeInput.style.opacity = opacity;
        bubbleSortBtn.style.opacity = opacity;
        insertionSortBtn.style.opacity = opacity;
        selectionSortBtn.style.opacity = opacity;
    }

    // Algorithms
    async function bubbleSort() {
        isSorting = true;
        toggleButtons(true);
        const bars = document.getElementsByClassName("array-bar");
        const n = array.length;
        const delay = 1000 / arraySizeInput.value;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (!isSorting) return; // Exit if interrupted

                bars[j].classList.add("active");
                bars[j + 1].classList.add("active");
                
                await sleep(delay);

                if (array[j] > array[j + 1]) {
                    // Swap logic
                    let temp = array[j];
                    array[j] = array[j + 1];
                    array[j + 1] = temp;

                    bars[j].style.height = `${array[j]}%`;
                    bars[j + 1].style.height = `${array[j + 1]}%`;
                }

                bars[j].classList.remove("active");
                bars[j + 1].classList.remove("active");
            }
            bars[n - i - 1].classList.add("sorted");
        }
        bars[0].classList.add("sorted");
        isSorting = false;
        toggleButtons(false);
    }

    async function insertionSort() {
        isSorting = true;
        toggleButtons(true);
        const bars = document.getElementsByClassName("array-bar");
        const n = array.length;
        const delay = 1000 / arraySizeInput.value;

        bars[0].classList.add("sorted");
        
        for (let i = 1; i < n; i++) {
            let key = array[i];
            let j = i - 1;
            
            bars[i].classList.add("active");
            await sleep(delay);

            while (j >= 0 && array[j] > key) {
                if (!isSorting) return;
                
                bars[j].classList.add("active");
                
                array[j + 1] = array[j];
                bars[j + 1].style.height = `${array[j + 1]}%`;
                
                await sleep(delay);
                
                bars[j].classList.remove("active");
                j = j - 1;
            }
            array[j + 1] = key;
            bars[j + 1].style.height = `${array[j + 1]}%`;
            
            bars[i].classList.remove("active");
            
            // Mark as sorted up to i
            for(let k = 0; k <= i; k++){
                 bars[k].classList.add("sorted");
            }
        }
        isSorting = false;
        toggleButtons(false);
    }

    async function selectionSort() {
        isSorting = true;
        toggleButtons(true);
        const bars = document.getElementsByClassName("array-bar");
        const n = array.length;
        const delay = 1000 / arraySizeInput.value;

        for (let i = 0; i < n - 1; i++) {
            let min_idx = i;
            bars[i].classList.add("active");

            for (let j = i + 1; j < n; j++) {
                if (!isSorting) return;

                bars[j].classList.add("active");
                await sleep(delay);

                if (array[j] < array[min_idx]) {
                    if (min_idx !== i) {
                        bars[min_idx].classList.remove("active");
                    }
                    min_idx = j;
                } else {
                    bars[j].classList.remove("active");
                }
            }

            // Swap
            let temp = array[min_idx];
            array[min_idx] = array[i];
            array[i] = temp;

            bars[min_idx].style.height = `${array[min_idx]}%`;
            bars[i].style.height = `${array[i]}%`;

            bars[min_idx].classList.remove("active");
            bars[i].classList.remove("active");
            bars[i].classList.add("sorted");
        }
        bars[n - 1].classList.add("sorted");
        isSorting = false;
        toggleButtons(false);
    }

    // Event Listeners
    generateArrayBtn.addEventListener("click", () => {
        isSorting = false; // Stop current sort
        generateArray(arraySizeInput.value);
    });
    
    arraySizeInput.addEventListener("input", () => {
        generateArray(arraySizeInput.value);
    });

    bubbleSortBtn.addEventListener("click", bubbleSort);
    insertionSortBtn.addEventListener("click", insertionSort);
    selectionSortBtn.addEventListener("click", selectionSort);

    // Initial load
    generateArray(arraySizeInput.value);
});
