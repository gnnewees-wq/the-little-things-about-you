
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;


// ==================================
// 1. LOAD CHARACTER IMAGES
// ==================================

function loadImage(path) {
    const img = new Image();
    img.src = path;

    img.onerror = () => {
        console.error("Failed to load image:", path);
    };

    return img;
}

// Her character
const characters = {
    down: loadImage("assets/characters/wxl (down).png"),
    up: loadImage("assets/characters/wxl (up).png"),
    left: loadImage("assets/characters/wxl (left).png"),
    right: loadImage("assets/characters/wxl (right).png")
};

// Momo
const momoImages = {
    down: loadImage("assets/characters/momo (down).png"),
    up: loadImage("assets/characters/momo (up).png"),
    left: loadImage("assets/characters/momo (left).png"),
    right: loadImage("assets/characters/momo (right).png")
};

// Miffy
const miffyImages = {
    down: loadImage("assets/characters/miffy (down).png"),
    up: loadImage("assets/characters/miffy (up).png"),
    left: loadImage("assets/characters/miffy (left).png"),
    right: loadImage("assets/characters/miffy (right).png")
};


// ==================================
// COFFEE EQUIPMENT IMAGES
// ==================================

const coffeeImages = {
    beans: loadImage("assets/coffee/Coffee Beans.png"),
    cups: loadImage("assets/coffee/Cups.png"),

    clock: loadImage("assets/coffee/Clock.png"),

    emptyGrinder: loadImage("assets/coffee/Empty Grinder.png"),
    grinder1: loadImage("assets/coffee/Grinder - 1 o'clock.png"),
    grinder5: loadImage("assets/coffee/Grinder - 5 o'clock.png"),
    grinder7: loadImage("assets/coffee/Grinder - 7 o'clock.png"),
    grinder10: loadImage("assets/coffee/Grinder - 10 o'clock.png"),

    emptyDripper: loadImage("assets/coffee/Empty Coffee Dripper.png"),
    dripperPowder: loadImage("assets/coffee/Dripper - Powder.png"),
    dripperProcessing: loadImage("assets/coffee/Dripper - Processing.png"),
    dripperDone: loadImage("assets/coffee/Dripper - Done.png"),

    kettle: loadImage("assets/coffee/Gooseneck Kettle.png"),

    refrigerator: loadImage("assets/coffee/Refrigerator.png"),
    openedRefrigerator: loadImage("assets/coffee/Opened Refrigerator.png"),

    hotAmericano: loadImage("assets/coffee/Hot Americano.png"),
    icedAmericano: loadImage("assets/coffee/Iced Americano.png")
};

// ==================================
// VINTAGE THRIFT SHOP SPRITES
// ==================================

const thriftImages = {
    accessoriesTable: loadImage("assets/thrift/Accessories Table.png"),

    camera1: loadImage("assets/thrift/Camera1.png"),
    camera2: loadImage("assets/thrift/Camera2.png"),
    camera3: loadImage("assets/thrift/Camera3.png"),

    cashierCounter: loadImage("assets/thrift/Cashier Counter.png"),

    clothingRack1: loadImage("assets/thrift/Clothing Rack1.png"),
    clothingRack2: loadImage("assets/thrift/Clothing Rack2.png"),
    clothingRack3: loadImage("assets/thrift/Clothing Rack3.png"),
    clothingRackSlanted1: loadImage("assets/thrift/Clothing Rack Slanted1.png"),
    clothingRackSlanted2: loadImage("assets/thrift/Clothing Rack Slanted2.png"),
    clothingRackSlanted3: loadImage("assets/thrift/Clothing Rack Slanted3.png"),


    emptyRack: loadImage("assets/thrift/Empty Rack.png"),
    emptyTable: loadImage("assets/thrift/Empty Table.png"),
    glassCabinet: loadImage("assets/thrift/Glass Cabinet.png"),

    handbag1: loadImage("assets/thrift/Handbag1.png"),
    handbag2: loadImage("assets/thrift/Handbag2.png"),
    handbag3: loadImage("assets/thrift/Handbag3.png"),

    kirby1: loadImage("assets/thrift/Kirby1.png"),
    kirby2: loadImage("assets/thrift/Kirby2.png"),
    kirby3: loadImage("assets/thrift/Kirby3.png"),

    mirror: loadImage("assets/thrift/Mirror.png"),
    mirrorImage: loadImage("assets/thrift/Mirror Image.png"),

    plant1: loadImage("assets/thrift/Plant1.png"),
    plant2: loadImage("assets/thrift/Plant2.png"),

    vinyl1: loadImage("assets/thrift/Vinyl Record Player1.png"),
    vinyl2: loadImage("assets/thrift/Vinyl Record Player2.png"),

    watch1: loadImage("assets/thrift/Watch1.png"),
    watch2: loadImage("assets/thrift/Watch2.png"),
    watch3: loadImage("assets/thrift/Watch3.png"),
    watch4: loadImage("assets/thrift/Watch4.png"),

    sunglass1: loadImage("assets/thrift/Sunglass1.png"),
    sunglass2: loadImage("assets/thrift/Sunglass2.png"),
    sunglass3: loadImage("assets/thrift/Sunglass3.png")
};

// COFFEE SHOP PLANT POSITIONS
const coffeePlants = [
    {
        image: thriftImages.plant1,
        x: 85,
        y: 420,
        width: 90,
        height: 110
    },
    {
        image: thriftImages.plant2,
        x: 825,
        y: 420,
        width: 100,
        height: 110
    },
    {
        image: thriftImages.plant1,
        x: 825,
        y: 65,
        width: 100,
        height: 110
    }
];

// CHECK MIRROR IMAGE LOADING
thriftImages.mirrorImage.onload = () => {
    console.log("Mirror Image loaded successfully!");
};

thriftImages.mirrorImage.onerror = () => {
    console.error("Mirror Image failed to load:", thriftImages.mirrorImage.src);
};

if (thriftImages.mirrorImage.complete) {
    console.log(
        "Mirror Image status:",
        thriftImages.mirrorImage.naturalWidth,
        thriftImages.mirrorImage.naturalHeight
    );
}

function checkCoffeeImages() {

    Object.entries(coffeeImages).forEach(([name, img]) => {

        img.onload = () => {
            console.log("Coffee image loaded:", name);
        };

        img.onerror = () => {
            console.error("Coffee image missing:", name);
        };

    });
}

checkCoffeeImages();

// ==================================
// WXL CARRYING SPRITES
// ==================================

const carryingImages = {

    beans: {
        down: loadImage("assets/characters/wxl (down - Coffee Beans).png"),
        left: loadImage("assets/characters/wxl (left - Coffee Beans).png"),
        right: loadImage("assets/characters/wxl (right - Coffee Beans).png")
    },

    powder: {
        down: loadImage("assets/characters/wxl (down - Powder).png"),
        left: loadImage("assets/characters/wxl (left - Powder).png"),
        right: loadImage("assets/characters/wxl (right - Powder).png")
    },

    kettle: {
        down: loadImage("assets/characters/wxl (down - Kettle).png"),
        left: loadImage("assets/characters/wxl (left - Kettle).png"),
        right: loadImage("assets/characters/wxl (right - Kettle).png")
    },

    emptyCup: {
        down: loadImage("assets/characters/wxl (down - Empty Cup).png"),
        left: loadImage("assets/characters/wxl (left - Empty Cup).png"),
        right: loadImage("assets/characters/wxl (right - Empty Cup).png")
    },

    hotAmericano: {
        down: loadImage("assets/characters/wxl (down - Hot Americano).png"),
        left: loadImage("assets/characters/wxl (left - Hot Americano).png"),
        right: loadImage("assets/characters/wxl (right - Hot Americano).png")
    },

    icedAmericano: {
        down: loadImage("assets/characters/wxl (down - Iced Americano).png"),
        left: loadImage("assets/characters/wxl (left - Iced Americano).png"),
        right: loadImage("assets/characters/wxl (right - Iced Americano).png")
    }
};

// CHAPTER 2 — OUTFIT AND ACCESSORY SPRITES
const thriftPlayerImages = {
    cheongsamCarry: {
        down: loadImage("assets/characters/wxl (down - Carrying Cheongsam).png"),
        left: loadImage("assets/characters/wxl (left - Carrying Cheongsam).png"),
        right: loadImage("assets/characters/wxl (right - Carrying Cheongsam).png"),
        up: loadImage("assets/characters/wxl (up - Carrying Cheongsam).png")
    },
    cheongsamWear: {
        down: loadImage("assets/characters/wxl (down - Wearing Cheongsam).png"),
        left: loadImage("assets/characters/wxl (left - Wearing Cheongsam).png"),
        right: loadImage("assets/characters/wxl (right - Wearing Cheongsam).png"),
        up: loadImage("assets/characters/wxl (up - Wearing Cheongsam).png")
    },
    handbag: {
        down: loadImage("assets/characters/wxl (down - Handbag).png"),
        left: loadImage("assets/characters/wxl (left - Handbag).png"),
        right: loadImage("assets/characters/wxl (right - Wearing Cheongsam).png"),
        up: loadImage("assets/characters/wxl (up - Handbag).png")
    },
    kirby: {
        down: loadImage("assets/characters/wxl (down - Kirby).png"),
        left: loadImage("assets/characters/wxl (left - Kirby).png"),
        right: loadImage("assets/characters/wxl (right - Wearing Cheongsam).png"),
        up: loadImage("assets/characters/wxl (up - Kirby).png")
    },
    watch: {
        down: loadImage("assets/characters/wxl (down - Watch).png"),
        left: loadImage("assets/characters/wxl (left - Kirby).png"),
        right: loadImage("assets/characters/wxl (right - Watch).png"),
        up: loadImage("assets/characters/wxl (up - Watch).png")
    },
    camera: {
        down: loadImage("assets/characters/wxl (down - Camera).png"),
        left: loadImage("assets/characters/wxl (left - Camera).png"),
        right: loadImage("assets/characters/wxl (right - Camera).png"),
        up: loadImage("assets/characters/wxl (up - Watch).png")
    }
};

// CHAPTER 2 — ROMANTIC ENDING SPRITES
const romanceImages = {
    nws: loadImage("assets/characters/nws.png"),

    looking: loadImage("assets/characters/Looking Each Other.png"),
    lookingCloser: loadImage("assets/characters/Looking Each Other - Closer.png"),
    aboutKissing: loadImage("assets/characters/About Kissing.png"),
    kissing: loadImage("assets/characters/Kissing.png"),
    holdingHands: loadImage("assets/characters/Holding Hands.png"),
    holdingHandsMove: loadImage("assets/characters/Holding Hands - move.png")
};

// ==================================
// WALKING IMAGES
// ==================================

// Player movement images
const playerMoveImages = {
    down: loadImage("assets/characters/wxl (down - move).png"),
    up: loadImage("assets/characters/wxl (up - move).png"),
    left: loadImage("assets/characters/wxl (left - move).png"),
    right: loadImage("assets/characters/wxl (right - move).png")
};

// Momo movement images
const momoMoveImages = {
    down: loadImage("assets/characters/momo (down - move).png"),
    up: loadImage("assets/characters/momo (up - move).png"),
    left: loadImage("assets/characters/momo (left - move).png"),
    right: loadImage("assets/characters/momo (right - move).png")
};

// Miffy movement images
const miffyMoveImages = {
    down: loadImage("assets/characters/miffy (down - move).png"),
    up: loadImage("assets/characters/miffy (up - move).png"),
    left: loadImage("assets/characters/miffy (left - move).png"),
    right: loadImage("assets/characters/miffy (right - move).png")
};

// Animation settings
let animationFrame = 0;
let lastFrameSwitch = 0;
const animationSpeed = 180;


// ==================================
// GAME BACKGROUND MUSIC
// ==================================

const backgroundMusic = new Audio(
    "/api/media?file=music/new-jeans-playlist.mp3"
);

backgroundMusic.loop = true;
backgroundMusic.volume = 0.25;

let backgroundMusicStarted = false;


// ==================================
// VINYL RECORD PLAYLIST
// ==================================

const vinylTracks = [
    {
        title: "Out Of Time — The Weeknd",
        src: "/api/media?file=music/out-of-time.mp3"
    },
    {
        title: "It's A Wrap — Mariah Carey",
        src: "/api/media?file=music/its-a-wrap.mp3"
    },
    {
        title: "You Are Not Alone — Michael Jackson",
        src: "/api/media?file=music/you-are-not-alone.mp3"
    },
    {
        title: "Egotistic — MAMAMOO",
        src: "/api/media?file=music/egotistic.mp3"
    },
    {
        title: "All I Ask — Adele",
        src: "/api/media?file=music/all-i-ask.mp3"
    }
];

const vinylAudio = new Audio();
vinylAudio.volume = 0.65;

let currentVinylIndex = 0;
let vinylSessionActive = false;


// ==================================
// BACKGROUND MUSIC FUNCTIONS
// ==================================

function startBackgroundMusic() {

    if (vinylSessionActive) return;

    if (!backgroundMusicStarted) {
        backgroundMusicStarted = true;
    }

    backgroundMusic.play().catch(error => {
        console.warn("BGM playback blocked:", error);
    });
}

function pauseBackgroundMusic() {
    backgroundMusic.pause();
}


// ==================================
// VINYL MUSIC PLAYER UI
// ==================================

const vinylPanel = document.createElement("div");

vinylPanel.style.cssText = `
    position: fixed;
    bottom: 25px;
    left: 50%;
    transform: translateX(-50%);
    background: #33251f;
    color: #f3d5ad;
    border: 2px solid #c69b70;
    border-radius: 12px;
    padding: 14px 22px;
    z-index: 9999;
    text-align: center;
    font-family: Georgia, serif;
    display: none;
    min-width: 280px;
`;

vinylPanel.innerHTML = `
    <div style="font-size:14px; margin-bottom:10px;">
        ♫ NOW PLAYING ♫
    </div>

    <div id="vinylTrackTitle"
         style="font-weight:bold; margin-bottom:12px;">
    </div>

    <button id="vinylPrevious">⏮ Previous</button>
    <button id="vinylNext">Next ⏭</button>
`;

document.body.appendChild(vinylPanel);

const vinylTrackTitle =
    document.getElementById("vinylTrackTitle");

const vinylPreviousButton =
    document.getElementById("vinylPrevious");

const vinylNextButton =
    document.getElementById("vinylNext");

// Style the buttons
[vinylPreviousButton, vinylNextButton].forEach(button => {
    button.style.cssText = `
        background: #edc99e;
        color: #33251f;
        border: none;
        border-radius: 6px;
        padding: 9px 13px;
        margin: 4px;
        cursor: pointer;
        font-weight: bold;
    `;
});


// ==================================
// PLAY SELECTED VINYL SONG
// ==================================

function playVinylTrack(index) {

    if (!vinylSessionActive) return;

    currentVinylIndex = index;

    const track = vinylTracks[currentVinylIndex];

    vinylAudio.pause();
    vinylAudio.currentTime = 0;

    vinylAudio.src = track.src;
    vinylAudio.load();

    vinylTrackTitle.textContent =
        `${currentVinylIndex + 1}/5 — ${track.title}`;

    vinylAudio.play().catch(error => {
        console.warn("Vinyl playback error:", error);
    });
}


// ==================================
// NEXT SONG
// ==================================

function nextVinylTrack() {

    if (currentVinylIndex < vinylTracks.length - 1) {

        playVinylTrack(currentVinylIndex + 1);

    } else {

        finishVinylSession();
    }
}


// ==================================
// PREVIOUS SONG
// ==================================

function previousVinylTrack() {

    if (currentVinylIndex > 0) {

        playVinylTrack(currentVinylIndex - 1);

    } else {

        // Replay the first song
        playVinylTrack(0);
    }
}


// ==================================
// START VINYL SESSION
// ==================================

function startVinylSession() {

    vinylSessionActive = true;

    pauseBackgroundMusic();

    currentVinylIndex = 0;

    vinylPanel.style.display = "block";

    playVinylTrack(0);
}


// ==================================
// FINISH VINYL SESSION
// ==================================

function finishVinylSession() {

    vinylAudio.pause();
    vinylAudio.currentTime = 0;

    vinylSessionActive = false;

    vinylPanel.style.display = "none";

    startBackgroundMusic();
}

// ==================================
// PRIVATE MEMORY VIDEO GALLERY
// ==================================

const memoryGallery = document.getElementById("memoryGallery");
const memoriesVideo = document.getElementById("memoriesVideo");
const closeMemoryGallery = document.getElementById("closeMemoryGallery");
const memoryLogin = document.getElementById("memoryLogin");
const memoryLoginForm = document.getElementById("memoryLoginForm");
const memoryPassword = document.getElementById("memoryPassword");
const memoryLoginMessage = document.getElementById("memoryLoginMessage");

let memoryAccessGranted = false;

function openMemoryGallery() {
    backgroundMusic.pause();

    if (vinylSessionActive) {
        finishVinylSession();
        backgroundMusic.pause();
    }

    memoryGallery.classList.remove("hidden");

    if (memoryAccessGranted) {
        showProtectedMemories();
    } else {
        memoryLogin.classList.remove("hidden");
        memoriesVideo.classList.add("hidden");
        memoryLoginMessage.textContent = "";
        memoryPassword.value = "";
        memoryPassword.focus();
    }
}

function showProtectedMemories() {
    memoryLogin.classList.add("hidden");
    memoriesVideo.classList.remove("hidden");
    memoriesVideo.src = "/api/media";
    memoriesVideo.load();
    memoriesVideo.currentTime = 0;

    memoriesVideo.play().catch(error => {
        console.warn("Video playback:", error);
    });
}

memoryLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const password = memoryPassword.value;
    const submitButton = memoryLoginForm.querySelector("button");

    memoryLoginMessage.classList.remove("error");
    memoryLoginMessage.textContent = "Checking password...";
    submitButton.disabled = true;

    try {
        const response = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ password })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to unlock the memories.");
        }

        memoryAccessGranted = true;
        memoryLoginMessage.textContent = "";
        showProtectedMemories();

    } catch (error) {
        memoryLoginMessage.textContent =
            error.message === "Incorrect password."
                ? "That password isn't quite right. Try again. ♡"
                : "Unable to unlock the memories. Please try again.";
        memoryLoginMessage.classList.add("error");
    } finally {
        submitButton.disabled = false;
    }
});

function closeMemoryGalleryWindow() {
    memoriesVideo.pause();
    memoriesVideo.removeAttribute("src");
    memoriesVideo.load();
    memoryGallery.classList.add("hidden");
    startBackgroundMusic();
}

closeMemoryGallery.addEventListener("click", closeMemoryGalleryWindow);

// BUTTON EVENTS

vinylNextButton.addEventListener("click", nextVinylTrack);

vinylPreviousButton.addEventListener("click", previousVinylTrack);


// AUTOMATICALLY PLAY THE NEXT SONG WHEN ONE FINISHES

vinylAudio.addEventListener("ended", () => {

    if (currentVinylIndex < vinylTracks.length - 1) {

        nextVinylTrack();

    } else {

        finishVinylSession();
    }
});


 // ==================================
 // 2. PLAYER SETTINGS
 // ==================================

const player = {
    x: 448,
    y: 420,
    width: 64,
    height: 96,
    speed: 3,
    direction: "down",
    isMoving: false
};

// Store the player's previous positions
const playerTrail = [];

const keys = {};


// ==================================
// 3. PET FOLLOWING SETTINGS
// ==================================


const pets = [
    {
        name: "Momo",
        x: 380,
        y: 350,
        direction: "down",
        images: momoImages,
        moveImages: momoMoveImages,
        speed: 2.5,
        isMoving: false,
        path: [],
        pathIndex: 0,
        pathGoalKey: null,
        lastPathTime: 0,
        hasInteracted: false
    },
    {
        name: "Miffy",
        x: 510,
        y: 350,
        direction: "down",
        images: miffyImages,
        moveImages: miffyMoveImages,
        speed: 2.5,
        isMoving: false,
        path: [],
        pathIndex: 0,
        pathGoalKey: null,
        lastPathTime: 0,
        hasInteracted: false
    }
];

// ==================================
// 4. INTERACTIVE OBJECTS
// ==================================

const objects = [
    {
        name: "Coffee Station",
        x: 230,
        y: 235,
        width: 100,
        height: 65,
        interactionRange: 125,
        message: "Welcome to the coffee shop! ☕\nLet's make your favourite iced Americano."
    }
];

// ==================================
// 5. KEYBOARD CONTROLS
// ==================================

window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();

    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
        e.preventDefault();
    }

    keys[key] = true;
    // START GAME BGM AFTER FIRST USER INPUT
    if (!backgroundMusicStarted && !vinylSessionActive) {
        startBackgroundMusic();
    }

    // ==================================
    // DEVELOPMENT SHORTCUTS
    // ==================================

    if (DEV_MODE && !e.repeat) {

        // PRESS 1 — COFFEE SHOP
        if (key === "1") {

            currentScene = "coffeeShop";

            player.x = 448;
            player.y = 420;
            player.direction = "down";

            pets[0].x = 380;
            pets[0].y = 350;

            pets[1].x = 510;
            pets[1].y = 350;

            dialogue.classList.add("hidden");

            console.log("Development mode: Entered Coffee Shop");
        }

        // PRESS 2 — VINTAGE THRIFT SHOP
        else if (key === "2") {

            currentScene = "thriftShop";

            player.x = 448;
            player.y = 440;
            player.direction = "up";

            pets[0].x = 380;
            pets[0].y = 430;

            pets[1].x = 510;
            pets[1].y = 430;

            dialogue.classList.add("hidden");

            console.log("Development mode: Entered Vintage Thrift Shop");
        }

        // Reset pet paths after changing rooms
        if (key === "1" || key === "2") {

            pets.forEach(pet => {
                pet.path = [];
                pet.pathIndex = 0;
                pet.pathTargetX = undefined;
                pet.pathTargetY = undefined;
                pet.lastPathTime = 0;
            });
        }
    }

    if (key === "e" && !e.repeat) {
        interact();
    }
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

// ==================================
// 6. COLLISION
// ==================================

const walls = [
    // Coffee counter
    { x: 100, y: 1, width: 330, height: 175 },

    // Coffee preparation station
    { x: 130, y: 205, width: 400, height: 60 },

    // TOP TABLE
    { x: 650, y: 170, width: 140, height: 70 },

    // TOP TABLE — LEFT AND RIGHT CHAIRS
    { x: 670, y: 250, width: 45, height: 40 },
    { x: 730, y: 250, width: 45, height: 40 },

    // TOP TABLE — UPPER CHAIRS
    { x: 670, y: 120, width: 45, height: 40 },
    { x: 730, y: 120, width: 45, height: 40 },

    // BOTTOM TABLE
    { x: 650, y: 370, width: 140, height: 70 },

    // BOTTOM TABLE — LEFT AND RIGHT CHAIRS
    { x: 670, y: 320, width: 45, height: 40 },
    { x: 730, y: 320, width: 45, height: 40 },

    // BOTTOM TABLE — LOWER CHAIRS
    { x: 670, y: 448, width: 45, height: 40 },
    { x: 730, y: 448, width: 45, height: 40 },

    // Refrigerator underneath the wall clock
    { x: 420, y: 70, width: 70, height: 120 },

    // Plants
    { x: 110, y: 478, width: 36, height: 50 },
    { x: 850, y: 478, width: 36, height: 50 },
    { x: 850, y: 120, width: 36, height: 50 }
];

const thriftWalls = [

    // ==================================
    // BACK WALL — CLOTHING RACKS
    // ==================================

    { x: 25, y: 15, width: 200, height: 180 },
    { x: 175, y: 15, width: 200, height: 180 },
    { x: 325, y: 15, width: 200, height: 180 },

    // ==================================
    // LEFT SIDE — SLANTED CLOTHING RACKS
    // ==================================

    { x: 80, y: 270, width: 140, height: 60 },
    { x: 90, y: 370, width: 140, height: 60 },

    // ==================================
    // MIRROR
    // ==================================

    { x: 478, y: 15, width: 125, height: 180 },

    // ==================================
    // CENTRE — DISPLAY TABLES
    // ==================================

    { x: 310, y: 300, width: 210, height: 90 },
    { x: 470, y: 300, width: 210, height: 90 },

    // ==================================
    // RIGHT SIDE — COLLECTIBLE RACK
    // ==================================

    { x: 588, y: 0, width: 120, height: 220 },

    // ==================================
    // CASHIER COUNTER
    // ==================================

    { x: 700, y: 40, width: 250, height: 180 },

    // ==================================
    // ACCESSORIES TABLES
    // ==================================

    { x: 755, y: 340, width: 100, height: 100 },
    { x: 765, y: 470, width: 100, height: 100 },

    // ==================================
    // FITTING ROOM
    // ==================================

    { x: 70, y: 425, width: 125, height: 145 }

];

function collides(x, y) {
    const margin = 12;

    const activeWalls =
        currentScene === "thriftShop"
            ? thriftWalls
            : walls;

    return activeWalls.some(wall =>
        x + player.width - margin > wall.x &&
        x + margin < wall.x + wall.width &&
        y + player.height - margin > wall.y &&
        y + player.height - margin < wall.y + wall.height
    );
}

 // ==================================
 // PET PATHFINDING SYSTEM
 // ==================================

const PET_GRID = {
    size: 16,
    left: 48,
    top: 48,
    right: 848,
    bottom: 512,
    columns: 51,
    rows: 30
};

// Check whether a pet can stand at a position
function isPetWalkable(x, y) {

    // Keep pets inside the room
    if (
        x < 48 ||
        y < 48 ||
        x + 64 > 912 ||
        y + 64 > 576
    ) {
        return false;
    }

    // Smaller collision box inside the sprite
    const hitbox = {
        x: x + 10,
        y: y + 12,
        width: 44,
        height: 44
    };

    // Check every obstacle
    const activeWalls =
        currentScene === "thriftShop"
            ? thriftWalls
            : walls;

    return !activeWalls.some(wall => {

        return (
            hitbox.x < wall.x + wall.width &&
            hitbox.x + hitbox.width > wall.x &&
            hitbox.y < wall.y + wall.height &&
            hitbox.y + hitbox.height > wall.y
        );

    });
}

// Convert grid coordinates into an index
function getGridIndex(column, row) {
    return row * PET_GRID.columns + column;
}

// Convert index into world coordinates
function getGridPosition(index) {

    const column = index % PET_GRID.columns;
    const row = Math.floor(index / PET_GRID.columns);

    return {
        x: PET_GRID.left + column * PET_GRID.size,
        y: PET_GRID.top + row * PET_GRID.size
    };
}

// Find the nearest walkable grid position
function findNearestWalkableCell(x, y) {

    let bestCell = null;
    let bestDistance = Infinity;

    for (let row = 0; row < PET_GRID.rows; row++) {

        for (let col = 0; col < PET_GRID.columns; col++) {

            const index = getGridIndex(col, row);
            const pos = getGridPosition(index);

            if (!isPetWalkable(pos.x, pos.y)) continue;

            const distance = Math.hypot(
                pos.x - x,
                pos.y - y
            );

            if (distance < bestDistance) {

                bestDistance = distance;

                bestCell = {
                    index,
                    x: pos.x,
                    y: pos.y
                };

            }
        }
    }

    return bestCell;
}

// ==================================
// A* PRIORITY QUEUE
// ==================================

function heapPush(heap, item) {

    let i = heap.length;
    heap.push(item);

    while (i > 0) {

        const parent = Math.floor((i - 1) / 2);

        if (heap[parent].f <= item.f) break;

        heap[i] = heap[parent];
        i = parent;

    }

    heap[i] = item;
}

function heapPop(heap) {

    const root = heap[0];
    const last = heap.pop();

    if (heap.length > 0) {

        let i = 0;

        while (true) {

            let smallest = i;
            const left = i * 2 + 1;
            const right = left + 1;

            if (
                left < heap.length &&
                heap[left].f < heap[smallest].f
            ) {
                smallest = left;
            }

            if (
                right < heap.length &&
                heap[right].f < heap[smallest].f
            ) {
                smallest = right;
            }

            if (smallest === i) break;

            heap[i] = heap[smallest];
            i = smallest;

        }

        heap[i] = last;

    }

    return root;
}

// ==================================
// A* PATHFINDING
// ==================================

function findPetPath(startX, startY, targetX, targetY) {

    const start = findNearestWalkableCell(startX, startY);
    const goal = findNearestWalkableCell(targetX, targetY);

    if (!start || !goal) return [];

    const totalCells =
        PET_GRID.columns * PET_GRID.rows;

    const gScore = new Float64Array(totalCells);
    gScore.fill(Infinity);

    const cameFrom = new Int32Array(totalCells);
    cameFrom.fill(-1);

    const closed = new Uint8Array(totalCells);

    const openHeap = [];

    function heuristic(index) {

        const a = getGridPosition(index);
        const b = getGridPosition(goal.index);

        return (
            Math.abs(a.x - b.x) +
            Math.abs(a.y - b.y)
        );
    }

    gScore[start.index] = 0;

    heapPush(openHeap, {
        index: start.index,
        f: heuristic(start.index)
    });

    let found = false;

    // Four possible movement directions
    const directions = [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0]
    ];

    while (openHeap.length > 0) {

        const current = heapPop(openHeap);
        const currentIndex = current.index;

        if (closed[currentIndex]) continue;

        if (currentIndex === goal.index) {
            found = true;
            break;
        }

        closed[currentIndex] = 1;

        const col = currentIndex % PET_GRID.columns;
        const row = Math.floor(
            currentIndex / PET_GRID.columns
        );

        for (const [dc, dr] of directions) {

            const nextCol = col + dc;
            const nextRow = row + dr;

            if (
                nextCol < 0 ||
                nextCol >= PET_GRID.columns ||
                nextRow < 0 ||
                nextRow >= PET_GRID.rows
            ) {
                continue;
            }

            const nextIndex = getGridIndex(
                nextCol,
                nextRow
            );

            if (closed[nextIndex]) continue;

            const nextPos = getGridPosition(nextIndex);

            if (!isPetWalkable(nextPos.x, nextPos.y)) {
                continue;
            }

            const tentativeG = gScore[currentIndex] + 1;

            if (tentativeG < gScore[nextIndex]) {

                cameFrom[nextIndex] = currentIndex;

                gScore[nextIndex] = tentativeG;

                heapPush(openHeap, {
                    index: nextIndex,
                    f: tentativeG + heuristic(nextIndex)
                });

            }

        }
    }

    if (!found) return [];

    // Reconstruct the path
    const path = [];

    let current = goal.index;

    while (current !== -1) {

        path.push(getGridPosition(current));

        if (current === start.index) break;

        current = cameFrom[current];

    }

    if (path[path.length - 1] === undefined) return [];

    return path.reverse();
}


// ==================================
// 7. PLAYER MOVEMENT
// ==================================

function update() {
    // Lock player movement during romantic ending
    if (thriftState.romanceStarted) {
        player.isMoving = false;
        return;
    }
    
    // Remember previous position
    const previousX = player.x;
    const previousY = player.y;

    let dx = 0;
    let dy = 0;

    if (keys["arrowup"] || keys["w"]) {
        dy = -player.speed;
        player.direction = "up";
    }

    if (keys["arrowdown"] || keys["s"]) {
        dy = player.speed;
        player.direction = "down";
    }

    if (keys["arrowleft"] || keys["a"]) {
        dx = -player.speed;
        player.direction = "left";
    }

    if (keys["arrowright"] || keys["d"]) {
        dx = player.speed;
        player.direction = "right";
    }

    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
        dx *= 0.707;
        dy *= 0.707;
    }

    const nextX = player.x + dx;
    const nextY = player.y + dy;

    if (
        nextX >= 0 &&
        nextX + player.width <= canvas.width &&
        !collides(nextX, player.y)
    ) {
        player.x = nextX;
    }

    if (
        nextY >= 0 &&
        nextY + player.height <= canvas.height &&
        !collides(player.x, nextY)
    ) {
        player.y = nextY;
    }

    // Check whether player actually moved
    player.isMoving =
        player.x !== previousX ||
        player.y !== previousY;

    // Record player's position
    playerTrail.push({
        x: player.x,
        y: player.y,
        direction: player.direction
    });

    if (playerTrail.length > 180) {
        playerTrail.shift();
    }

    // Keep only the latest 180 positions
    if (playerTrail.length > 180) {
        playerTrail.shift();
    }
}

function drawCoffeeImage(img, x, y, width, height) {

        if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, x, y, width, height);
        }
}

// ==================================
// CHAPTER 2 — VINTAGE THRIFT SHOP
// ==================================

function drawFittingRoom() {
    ctx.save();

    const x = 40;
    const y = 425;
    const w = 165;
    const h = 145;

    // Floor shadow
    ctx.fillStyle = "rgba(45, 28, 20, 0.25)";
    ctx.fillRect(x + 10, y + h - 5, w, 12);

    // Wooden side walls
    ctx.fillStyle = "#68432F";
    ctx.fillRect(x, y, 13, h);
    ctx.fillRect(x + w - 13, y, 13, h);

    // Back wall
    ctx.fillStyle = "#8B6246";
    ctx.fillRect(x + 13, y, w - 26, 13);

    // Inner wall
    ctx.fillStyle = "#B58F68";
    ctx.fillRect(x + 13, y + 13, w - 26, h - 26);

    // Wooden floor inside
    ctx.fillStyle = "#9C704F";
    ctx.fillRect(x + 13, y + h - 28, w - 26, 15);

    // Top wooden frame
    ctx.fillStyle = "#49352B";
    ctx.fillRect(x, y, w, 9);

    ctx.fillStyle = "#C18B5D";
    ctx.fillRect(x + 8, y + 9, w - 16, 5);

    // Curtain rod
    ctx.fillStyle = "#49352B";
    ctx.fillRect(x + 20, y + 22, w - 40, 5);

    // Curtain rings
    for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "#D5B77F";
        ctx.fillRect(x + 30 + i * 18, y + 27, 4, 6);
    }

    // Curtain
    ctx.fillStyle = "#9B5360";
    ctx.fillRect(x + 22, y + 32, w - 44, h - 55);

    // Curtain folds
    ctx.strokeStyle = "#713D4A";
    ctx.lineWidth = 3;

    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 28 + i * 23, y + 35);
        ctx.lineTo(x + 28 + i * 23, y + h - 27);
        ctx.stroke();
    }

    // Curtain highlights
    ctx.strokeStyle = "rgba(255, 220, 205, 0.25)";
    ctx.lineWidth = 2;

    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 35 + i * 23, y + 38);
        ctx.lineTo(x + 35 + i * 23, y + h - 30);
        ctx.stroke();
    }

    // Small fitting room sign
    ctx.fillStyle = "#49352B";
    ctx.fillRect(x + 35, y + 9, 95, 22);

    ctx.fillStyle = "#FFF0D6";
    ctx.font = "bold 11px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("FITTING ROOM", x + 82, y + 24);

    // Side mirror
    ctx.fillStyle = "#49352B";
    ctx.fillRect(x + w - 27, y + 45, 10, 60);

    ctx.fillStyle = "#B9D5D5";
    ctx.fillRect(x + w - 25, y + 48, 6, 54);

    // Mirror reflection
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillRect(x + w - 24, y + 51, 2, 20);

    // Bottom wooden border
    ctx.fillStyle = "#49352B";
    ctx.fillRect(x, y + h - 10, w, 10);

    ctx.restore();
}

function drawVintageRug() {
    ctx.save();

    const x = 300;
    const y = 435;
    const w = 360;
    const h = 110;

    // Rug shadow
    ctx.fillStyle = "rgba(45, 28, 20, 0.22)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2 + 4, y + h / 2 + 6,
        w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Outer rug
    ctx.fillStyle = "#713F45";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2,
        w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Main rug
    ctx.fillStyle = "#A96E64";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2,
        w / 2 - 8, h / 2 - 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner cream border
    ctx.strokeStyle = "#E7C99D";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2,
        w / 2 - 17, h / 2 - 17, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Inner decorative border
    ctx.strokeStyle = "#D9A77D";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2,
        w / 2 - 28, h / 2 - 27, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Centre decoration
    ctx.fillStyle = "#E7C99D";

    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(x + 100 + i * 40, y + h / 2, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    // Decorative diamonds
    for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(x + 65 + i * 78, y + h / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "#E7C99D";
        ctx.fillRect(-5, -5, 10, 10);
        ctx.restore();
    }

    ctx.restore();
}

function drawThriftShop() {

    // WOODEN FLOOR
    ctx.fillStyle = "#B58F68";
    ctx.fillRect(0, 0, 960, 624);

    // Floorboards
    for (let y = 48; y < 576; y += 32) {

        for (let x = 48; x < 912; x += 96) {

            ctx.fillStyle =
                (Math.floor(x / 96) + Math.floor(y / 32)) % 2 === 0
                    ? "#C5A17B"
                    : "#B9916B";

            ctx.fillRect(x, y, 96, 32);

            ctx.strokeStyle = "rgba(85, 55, 35, 0.2)";
            ctx.strokeRect(x, y, 96, 32);
        }
    }

    // WALLS
    ctx.fillStyle = "#684A37";
    ctx.fillRect(0, 0, 960, 48);
    ctx.fillRect(0, 48, 48, 528);
    ctx.fillRect(912, 48, 48, 528);

    // Bottom wall with entrance
    ctx.fillRect(48, 576, 350, 48);
    ctx.fillRect(562, 576, 350, 48);

    // DECORATIVE RUG
    drawVintageRug();

    // FITTING ROOM
    drawFittingRoom();

    // ==================================
    // CLOTHING RACKS — BACK WALL
    // ==================================

    drawCoffeeImage(thriftImages.clothingRack1, 25, 15, 200, 180);
    drawCoffeeImage(thriftImages.clothingRack2, 175, 15, 200, 180);
    drawCoffeeImage(thriftImages.clothingRack3, 325, 15, 200, 180);

    drawCoffeeImage(thriftImages.clothingRackSlanted1, 40, 160, 220, 180);
    drawCoffeeImage(thriftImages.clothingRackSlanted2, 50, 250, 220, 180);
    //drawCoffeeImage(thriftImages.clothingRackSlanted3, 53, 350, 220, 150);


    // ==================================
    // LEFT SIDE — GLASS CABINET
    // ==================================

    // drawCoffeeImage(
    //     thriftImages.glassCabinet,
    //     780, 360, 170, 220
    // );

    // ==================================
    // MIRROR — ORIGINAL + REVEALED IMAGE
    // ==================================

    if (thriftState.mirrorRevealed) {

        // Draw the revealed mirror image if it has loaded
        if (
            thriftImages.mirrorImage &&
            thriftImages.mirrorImage.complete &&
            thriftImages.mirrorImage.naturalWidth > 0
        ) {
            drawCoffeeImage(
                thriftImages.mirrorImage,
                478, 15, 125, 180
            );
        } else {
            // Keep the original mirror visible if replacement fails
            drawCoffeeImage(
                thriftImages.mirror,
                478, 15, 125, 180
            );

            console.warn("Mirror Image.png is not loaded!");
        }

    } else {

        // Original mirror before interaction
        drawCoffeeImage(
            thriftImages.mirror,
            478, 15, 125, 180
        );

    }

    // ==================================
    // CENTRE — DISPLAY TABLE
    // ==================================

    drawCoffeeImage(
        thriftImages.emptyTable,
        270, 230, 250, 170
    );

    drawCoffeeImage(
        thriftImages.emptyTable,
        470, 230, 250, 170
    );

    // Handbags on table
    drawCoffeeImage(thriftImages.handbag1, 310, 225, 80, 80);
    drawCoffeeImage(thriftImages.handbag2, 400, 225, 80, 80);
    drawCoffeeImage(thriftImages.handbag3, 357, 247, 80, 80);

    // Vinyl players
    drawCoffeeImage(thriftImages.vinyl1, 500, 238, 105, 95);
    drawCoffeeImage(thriftImages.vinyl2, 585, 238, 105, 95);

    // ==================================
    // RIGHT SIDE — COLLECTIBLE RACK
    // ==================================

    drawCoffeeImage(
        thriftImages.emptyRack,
        550, 0, 200, 220
    );

    // Cameras
    drawCoffeeImage(thriftImages.camera1, 596, 72, 42, 38);
    drawCoffeeImage(thriftImages.camera2, 630, 72, 42, 38);
    drawCoffeeImage(thriftImages.camera3, 664, 72, 42, 38);

    // Watches
    drawCoffeeImage(thriftImages.watch1, 598, 110, 35, 40);
    drawCoffeeImage(thriftImages.watch2, 645, 110, 35, 40);
    drawCoffeeImage(thriftImages.watch3, 622, 110, 35, 40);
    drawCoffeeImage(thriftImages.watch4, 670, 110, 35, 40);

    // Kirby collectibles
    if (!thriftState.kirbysCollected.includes("kirby1")) {
        drawCoffeeImage(thriftImages.kirby1, 670, 35, 40, 40);
    }

    if (!thriftState.kirbysCollected.includes("kirby2")) {
        drawCoffeeImage(thriftImages.kirby2, 628, 19, 70, 70);
    }

    if (!thriftState.kirbysCollected.includes("kirby3")) {
        drawCoffeeImage(thriftImages.kirby3, 580, 25, 70, 70);
    }

    // Sunglasses
    drawCoffeeImage(thriftImages.sunglass1, 602, 150, 35, 40);
    drawCoffeeImage(thriftImages.sunglass2, 665, 150, 35, 40);
    drawCoffeeImage(thriftImages.sunglass3, 634, 150, 35, 40);

    // SHOP SIGN — ABOVE CASHIER COUNTER
    ctx.fillStyle = "#49352B";
    ctx.fillRect(723, 0, 189, 48);

    ctx.strokeStyle = "#B9916B";
    ctx.lineWidth = 2;
    ctx.strokeRect(723, 0, 188, 48);

    ctx.fillStyle = "#FFF2DB";
    ctx.font = "bold 20px Georgia";
    ctx.textAlign = "center";

    ctx.fillText(
        "Eunice Vintage",
        818,
        30
    );

    // ==================================
    // CASHIER — NWS BEHIND THE COUNTER
    // ==================================

    // Draw NWS first, so she appears BEHIND the counter
    if (!thriftState.romanceStarted) {
        drawCoffeeImage(
            romanceImages.nws,
            790, 40, 75, 145
        );
    }

    // Draw the counter in front of NWS
    drawCoffeeImage(
        thriftImages.cashierCounter,
        695, 20, 250, 240
    );

    // Accessories table
    drawCoffeeImage(
        thriftImages.accessoriesTable,
        710, 275, 195, 170
    );
    
    drawCoffeeImage(
        thriftImages.accessoriesTable,
        720, 390, 195, 170
    );

    // Plants
    //drawCoffeeImage(thriftImages.plant1, 840, 65, 65, 75);
    //drawCoffeeImage(thriftImages.plant2, 850, 535, 65, 75);

    // ENTRANCE
    ctx.fillStyle = "#49352B";
    ctx.fillRect(398, 576, 164, 48);

    ctx.fillStyle = "#A77A54";
    ctx.fillRect(410, 576, 140, 8);
}


function drawThriftShopForegroundObjects() {

    const playerFeetY = player.y + player.height;

    // CENTRAL DISPLAY TABLES
    // Redraw them over WXL when she is standing behind them.
    if (playerFeetY < 400) {

        drawCoffeeImage(
            thriftImages.emptyTable,
            270, 230, 250, 170
        );

        drawCoffeeImage(
            thriftImages.emptyTable,
            470, 230, 250, 170
        );

        // Handbags
        drawCoffeeImage(thriftImages.handbag1, 310, 225, 80, 80);
        drawCoffeeImage(thriftImages.handbag2, 400, 225, 80, 80);
        drawCoffeeImage(thriftImages.handbag3, 357, 247, 80, 80);

        // Vinyl record players
        drawCoffeeImage(thriftImages.vinyl1, 500, 238, 105, 95);
        drawCoffeeImage(thriftImages.vinyl2, 585, 238, 105, 95);
    }

    // FIRST ACCESSORIES TABLE
    if (playerFeetY < 445) {
        drawCoffeeImage(
            thriftImages.accessoriesTable,
            710, 275, 195, 170
        );
    }

    // SECOND ACCESSORIES TABLE
    if (playerFeetY < 560) {
        drawCoffeeImage(
            thriftImages.accessoriesTable,
            720, 390, 195, 170
        );
    }
}


function drawThriftShopRackForeground() {

    const playerFeetY = player.y + player.height;

    // CLOTHING RACK SLANTED1
    // Base position: 160 + 180 = 340
    // Draw over player when she is behind this rack.
    if (playerFeetY < 340) {

        drawCoffeeImage(
            thriftImages.clothingRackSlanted1,
            40, 160, 220, 180
        );
    }

    // CLOTHING RACK SLANTED2
    // Base position: 250 + 180 = 430
    // Draw over player when she is behind this rack.
    if (playerFeetY < 430) {

        drawCoffeeImage(
            thriftImages.clothingRackSlanted2,
            50, 250, 220, 180
        );
    }
}

// ==================================
// 8. DRAW ENVIRONMENT
// ==================================

function drawWorld() {

    if (currentScene === "thriftShop") {
        drawThriftShop();
        return;
    }

    // ==================================
    // 1. WOODEN FLOOR
    // ==================================

    ctx.fillStyle = "#B58F68";
    ctx.fillRect(0, 0, 960, 624);

    // Wooden floorboards
    const plankColors = [
        "#C5A17B",
        "#B9916B",
        "#C9A680",
        "#B58D65"
    ];

    for (let y = 48; y < 576; y += 32) {

        for (let x = 48; x < 912; x += 96) {

            const offset = (y / 32) % 2 === 0 ? 0 : 48;

            ctx.fillStyle =
                plankColors[Math.floor(x / 96 + y / 32) % 4];

            ctx.fillRect(x + offset, y, 96, 32);

            // Wood grain
            ctx.fillStyle = "rgba(90, 55, 30, 0.12)";
            ctx.fillRect(x + offset + 12, y + 8, 28, 2);

            // Plank separation
            ctx.strokeStyle = "rgba(85, 55, 35, 0.2)";
            ctx.strokeRect(x + offset, y, 96, 32);
        }
    }

    // ==================================
    // 2. WALLS
    // ==================================

    // Main wall
    ctx.fillStyle = "#684A37";
    ctx.fillRect(0, 0, 960, 48);

    // Wall decoration
    ctx.fillStyle = "#987052";
    ctx.fillRect(0, 40, 960, 8);

    // Side walls
    ctx.fillStyle = "#684A37";
    ctx.fillRect(0, 48, 48, 528);
    ctx.fillRect(912, 48, 48, 528);

    // Bottom wall, leaving an entrance
    ctx.fillRect(48, 576, 350, 48);
    ctx.fillRect(562, 576, 350, 48);

    // ==================================
    // 3. WINDOWS
    // ==================================

    function drawWindow(x, y, width, height) {

        // Window frame
        ctx.fillStyle = "#49352B";
        ctx.fillRect(x - 5, y - 5, width + 10, height + 10);

        // Glass
        ctx.fillStyle = "#A6C5C4";
        ctx.fillRect(x, y, width, height);

        // Window divisions
        ctx.fillStyle = "#E4C59C";
        ctx.fillRect(x + width / 2 - 3, y, 6, height);
        ctx.fillRect(x, y + height / 2 - 3, width, 6);

        // Light reflection
        ctx.fillStyle = "#DDE5D4";
        ctx.fillRect(x + 8, y + 8, 10, 4);

        // Window sill
        ctx.fillStyle = "#D0A579";
        ctx.fillRect(x - 8, y + height, width + 16, 7);
    }

    drawWindow(500, 8, 110, 32);
    drawWindow(680, 8, 110, 32);

    // ==================================
    // 4. COFFEE COUNTER
    // ==================================

    // Counter body
    ctx.fillStyle = "#65432F";
    ctx.fillRect(100, 100, 330, 75);

    // Counter top
    ctx.fillStyle = "#D0A477";
    ctx.fillRect(100, 100, 330, 15);

    ctx.fillStyle = "#8B6042";
    ctx.fillRect(100, 115, 330, 8);

    // Front wooden panels
    for (let x = 115; x < 420; x += 75) {
        ctx.strokeStyle = "#A47750";
        ctx.strokeRect(x, 130, 60, 35);
    }
    
    // ==================================
    // COFFEE PREPARATION WORKSTATION
    // ==================================

    // Large wooden preparation table
    ctx.fillStyle = "#65432F";
    ctx.fillRect(100, 215, 430, 45);

    // Tabletop
    ctx.fillStyle = "#D2A67B";
    ctx.fillRect(100, 210, 430, 12);

    ctx.fillStyle = "#A87950";
    ctx.fillRect(110, 222, 410, 5);

    // Table front panels
    ctx.fillStyle = "#80563C";
    ctx.fillRect(115, 235, 400, 20);

    // Small payment register
    ctx.fillStyle = "#49352F";
    ctx.fillRect(470, 190, 38, 25);

    ctx.fillStyle = "#D9BC8C";
    ctx.fillRect(475, 195, 28, 14);
    
    // ==================================
    // DRAW COFFEE OBJECTS
    // ==================================

    function drawCoffeeLabel(text, x, y) {

        ctx.save();

        ctx.font = "bold 10px Georgia";

        const width = ctx.measureText(text).width + 12;

        ctx.fillStyle = "#49352F";
        ctx.fillRect(x - width / 2, y - 9, width, 18);

        ctx.strokeStyle = "#D8B68D";
        ctx.strokeRect(x - width / 2, y - 9, width, 18);

        ctx.fillStyle = "#FFF2DB";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(text, x, y);

        ctx.restore();
    }

    function drawCoffeeObjects() {

        // COFFEE BEANS
        if (!coffeeState.beansCollected) {

            drawCoffeeImage(
                coffeeImages.beans,
                155, 160, 40, 48
            );
        }

        // CUPS
        if (!coffeeState.cupCollected) {

            drawCoffeeImage(
                coffeeImages.cups,
                225, 160, 48, 48
            );
        }

        // GRINDER
        let grinderImage = coffeeImages.emptyGrinder;
        let grinderLabel = "EMPTY GRINDER";

        if (coffeeState.grinder === "grinding") {

            grinderImage =
                coffeeImages[grinderAnimation.currentFrame];

            grinderLabel = "GRINDING...";

        } else if (coffeeState.grinder === "groundReady") {

            grinderImage = coffeeImages.grinder1;
            grinderLabel = "COFFEE POWDER READY";
        }

        drawCoffeeImage(
            grinderImage,
            300, 152, 55, 56
        );

        // DRIPPER
        let dripperImage = coffeeImages.emptyDripper;
        let dripperLabel = "EMPTY DRIPPER";

        if (coffeeState.dripper === "powder") {
            dripperImage = coffeeImages.dripperPowder;
            dripperLabel = "DRIPPER";
        }

        if (coffeeState.dripper === "processing") {
            dripperImage = coffeeImages.dripperProcessing;
            dripperLabel = "BREWING";
        }

        if (coffeeState.dripper === "done") {
            dripperImage = coffeeImages.dripperDone;
            dripperLabel = "COFFEE READY";
        }

        drawCoffeeImage(
            dripperImage,
            375, 156, 50, 52
        );

        // KETTLE
        if (!coffeeState.kettleCollected) {

            drawCoffeeImage(
                coffeeImages.kettle,
                450, 152, 55, 56
            );
        }

        // REFRIGERATOR
        const fridgeImage = coffeeState.refrigeratorOpen
            ? coffeeImages.openedRefrigerator
            : coffeeImages.refrigerator;

        let fridgeLabel = "REFRIGERATOR";

        if (coffeeState.refrigeratorOpen && !coffeeState.completed) {
            fridgeLabel = "ADD ICE";
        }

        if (coffeeState.completed) {
            fridgeLabel = "DONE!";
        }

        drawCoffeeLabel(
            fridgeLabel,
            835, 140
        );
    }

    // ==================================
    // 7. TABLE AND CHAIRS
    // ==================================

    // Main table
    ctx.fillStyle = "#60402D";
    ctx.fillRect(650, 170, 140, 70);
    ctx.fillStyle = "#60402D";
    ctx.fillRect(650, 370, 140, 70);

    ctx.fillStyle = "#B88758";
    ctx.fillRect(656, 176, 128, 58);
    ctx.fillStyle = "#B88758";
    ctx.fillRect(656, 376, 128, 58);

    // Table decoration
    ctx.fillStyle = "#F1E2C8";
    ctx.fillRect(705, 195, 25, 15);
    ctx.fillStyle = "#F1E2C8";
    ctx.fillRect(705, 395, 25, 15);

    // Chairs up
    function drawChair(x, y) {

        ctx.fillStyle = "#65432F";
        ctx.fillRect(x, y, 45, 12);

        ctx.fillStyle = "#A87950";
        ctx.fillRect(x + 5, y + 12, 35, 20);

        ctx.fillStyle = "#65432F";
        ctx.fillRect(x + 8, y + 30, 5, 8);
        ctx.fillRect(x + 32, y + 30, 5, 8);
    }

    drawChair(670, 250);
    drawChair(730, 250);
    drawChair(730, 120);
    drawChair(670, 120);
    drawChair(670, 320);
    drawChair(730, 320);
    drawChair(670, 448);
    drawChair(730, 448);

    // ==================================
    // 8. VINTAGE COFFEE RUG
    // ==================================

    function drawCoffeeRug() {

        ctx.save();

        // Rug shadow
        ctx.fillStyle = "rgba(55, 35, 25, 0.25)";
        ctx.beginPath();
        ctx.ellipse(480, 505, 190, 65, 0, 0, Math.PI * 2);
        ctx.fill();

        // Main oval rug
        ctx.fillStyle = "#754B43";
        ctx.beginPath();
        ctx.ellipse(480, 495, 185, 62, 0, 0, Math.PI * 2);
        ctx.fill();

        // Outer decorative border
        ctx.strokeStyle = "#D9B58A";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(480, 495, 174, 52, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner border
        ctx.strokeStyle = "#F0D9B5";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(480, 495, 160, 41, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner rug colour
        ctx.fillStyle = "#A86F60";
        ctx.beginPath();
        ctx.ellipse(480, 495, 155, 36, 0, 0, Math.PI * 2);
        ctx.fill();

        // Decorative coffee bean motifs
        ctx.fillStyle = "#E8C89D";

        const beanPositions = [
            [345, 495], [615, 495],
            [390, 472], [570, 472],
            [390, 518], [570, 518]
        ];

        beanPositions.forEach(([x, y]) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(-0.5);

            ctx.beginPath();
            ctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#754B43";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-4, 0);
            ctx.quadraticCurveTo(0, -2, 4, 0);
            ctx.stroke();

            ctx.restore();
        });

        // Centre text
        ctx.fillStyle = "#FFF0D5";
        ctx.font = "bold 25px Georgia";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("COFFEE", 480, 495);

        ctx.restore();
    }

    // Draw rug
    drawCoffeeRug();

    // ==================================
    // 10. WALL DECORATIONS
    // ==================================

    // PIXEL ART WALL CLOCK
    drawCoffeeImage(
        coffeeImages.clock,
        390, -12, 65, 65
    );
    // Menu board
    ctx.fillStyle = "#332923";
    ctx.fillRect(100, 45, 280, 50);

    ctx.fillStyle = "#E5C89F";
    ctx.font = "25px Georgia";
    ctx.fillText("Eunice's Coffee & Tea", 120, 78);

    // ==================================
    // 11. ENTRANCE
    // ==================================

    ctx.fillStyle = "#49352B";
    ctx.fillRect(398, 576, 164, 48);

    ctx.fillStyle = "#A77A54";
    ctx.fillRect(410, 576, 140, 8);

    ctx.fillStyle = "#D9BC8C";
    ctx.fillRect(470, 580, 20, 4);

    // ==================================
    // REFRIGERATOR — BACKGROUND LAYER
    // ==================================

    const fridgeImage = coffeeState.refrigeratorOpen
        ? coffeeImages.openedRefrigerator
        : coffeeImages.refrigerator;

    drawCoffeeImage(
        fridgeImage,
        420, 70, 90, 120
    );
}

function drawCoffeeStationForeground() {

    function label(text, x, y) {
        ctx.save();

        ctx.font = "bold 10px Georgia";

        const width = ctx.measureText(text).width + 12;

        ctx.fillStyle = "#49352F";
        ctx.fillRect(x - width / 2, y - 9, width, 18);

        ctx.strokeStyle = "#D8B68D";
        ctx.lineWidth = 1;
        ctx.strokeRect(x - width / 2, y - 9, width, 18);

        ctx.fillStyle = "#FFF2DB";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, x, y);

        ctx.restore();
    }

    // Draw equipment again in the foreground.
    // This prevents WXL and the pets from covering the sprites.

    if (!coffeeState.beansCollected) {
        drawCoffeeImage(coffeeImages.beans, 115, 175, 40, 48);
        label("BEANS", 135, 160);
    }

    if (!coffeeState.cupCollected) {
        drawCoffeeImage(coffeeImages.cups, 170, 180, 48, 48);
        label("CUPS", 190, 160);
    }

    let grinderImage = coffeeImages.emptyGrinder;
    let grinderLabel = "GRINDER";

    if (coffeeState.grinder === "grinding") {
        grinderImage = coffeeImages[grinderAnimation.currentFrame];
        grinderLabel = "GRINDING";
    } else if (coffeeState.grinder === "groundReady") {
        grinderImage = coffeeImages.grinder1;
        grinderLabel = "POWDER";
    }

    drawCoffeeImage(grinderImage, 230, 170, 55, 56);
    label(grinderLabel, 260, 155);

    let dripperImage = coffeeImages.emptyDripper;
    let dripperLabel = "DRIPPER";

    if (coffeeState.dripper === "powder") {
        dripperImage = coffeeImages.dripperPowder;
    } else if (coffeeState.dripper === "processing") {
        dripperImage = coffeeImages.dripperProcessing;
        dripperLabel = "BREWING";
    } else if (coffeeState.dripper === "done") {
        dripperImage = coffeeImages.dripperDone;
        dripperLabel = "READY";
    }

    drawCoffeeImage(dripperImage, 310, 175, 50, 52);
    label(dripperLabel, 340, 160);

    if (!coffeeState.kettleCollected) {
        drawCoffeeImage(coffeeImages.kettle, 385, 170, 55, 56);
        label("KETTLE", 415, 160);
    }
}

// ==================================
// COFFEE SHOP — FOREGROUND OBJECTS
// ==================================

function drawCoffeeForegroundObjects() {

    const playerFeetY = player.y + player.height;

    // Coffee preparation table foreground
    if (playerFeetY < 260) {

        ctx.fillStyle = "#65432F";
        ctx.fillRect(100, 215, 430, 45);

        ctx.fillStyle = "#D2A67B";
        ctx.fillRect(100, 210, 430, 12);

        ctx.fillStyle = "#A87950";
        ctx.fillRect(110, 222, 410, 5);

        ctx.fillStyle = "#80563C";
        ctx.fillRect(115, 235, 400, 20);
    }
}

// Draw plants behind WXL
function drawCoffeePlantsBehindPlayer() {

    const playerFeetY = player.y + player.height;

    coffeePlants.forEach(plant => {

        const plantBottom = plant.y + plant.height;

        if (playerFeetY >= plantBottom) {
            drawCoffeeImage(
                plant.image,
                plant.x, plant.y,
                plant.width, plant.height
            );
        }
    });
}


// Draw plants in front of WXL
function drawCoffeePlantsInFrontPlayer() {

    const playerFeetY = player.y + player.height;

    coffeePlants.forEach(plant => {

        const plantBottom = plant.y + plant.height;

        if (playerFeetY < plantBottom) {
            drawCoffeeImage(
                plant.image,
                plant.x, plant.y,
                plant.width, plant.height
            );
        }
    });
}

// ==================================
// UPDATE ICE ANIMATION
// ==================================

function updateIceAnimation() {

    if (!iceAnimation.active) return;

    const elapsed = Date.now() - iceAnimation.startTime;

    if (elapsed >= iceAnimation.duration) {

        iceAnimation.active = false;

        // Change the drink WXL is holding
        coffeeState.holding = "icedAmericano";

        // Remember that ice has already been added
        coffeeState.hasIce = true;

        coffeeState.completed = true;
        coffeeState.step = 11;

        dialogueText.textContent =
            "YOUR ICED AMERICANO IS READY! ❤️\n\n" +
            "Freshly brewed coffee, perfectly chilled with ice.\n\n" +
            "Just the way you like it. ☕";
    }
}

// ==================================
// DRAW ICE ANIMATION
// ==================================

function drawIceAnimation() {

    if (!iceAnimation.active) return;

    const progress =
        Math.min(
            (Date.now() - iceAnimation.startTime) /
            iceAnimation.duration,
            1
        );

    ctx.save();

    // Draw small ice cubes falling towards WXL's cup
    const targetX = player.x + player.width / 2;
    const targetY = player.y + 35;

    for (let i = 0; i < 3; i++) {

        const startX = targetX - 15 + i * 12;

        const iceX = startX + Math.sin(progress * Math.PI * 2 + i) * 5;

        const iceY = targetY - 35 + progress * 35;

        ctx.fillStyle = "#A8D8E8";
        ctx.fillRect(iceX, iceY, 8, 8);

        ctx.fillStyle = "#E1F4F7";
        ctx.fillRect(iceX + 2, iceY + 1, 3, 2);
    }

    ctx.restore();
}

// ==================================
// UPDATE GRINDER ANIMATION
// ==================================

function updateGrinderAnimation() {

    if (!grinderAnimation.active) return;

    const now = Date.now();

    if (
        now - grinderAnimation.lastFrameTime <
        grinderAnimation.frameDuration
    ) {
        return;
    }

    grinderAnimation.lastFrameTime = now;

    grinderAnimation.frameIndex++;

    // Check whether all four positions have played
    if (
        grinderAnimation.frameIndex >=
        grinderAnimation.frames.length
    ) {

        grinderAnimation.active = false;

        // Return grinder to starting position
        grinderAnimation.currentFrame = "grinder1";

        // Coffee beans become coffee powder
        coffeeState.grinder = "groundReady";

        dialogueText.textContent =
            "GRINDING COMPLETE! ☕\n\n" +
            "The fresh coffee beans have been ground into powder.\n\n" +
            "Press E near the grinder to collect your coffee powder.";

        return;
    }

    // Display the next grinder position
    grinderAnimation.currentFrame =
        grinderAnimation.frames[grinderAnimation.frameIndex];
}

// ==================================
// UPDATE DRIPPER ANIMATION
// ==================================

function updateDripperAnimation() {

    if (!dripperAnimation.active) return;

    const elapsed =
        Date.now() - dripperAnimation.startTime;

    if (elapsed >= dripperAnimation.duration) {

        dripperAnimation.active = false;

        // Brewing is complete
        coffeeState.dripper = "done";

        coffeeState.step = 6;

        dialogueText.textContent =
            "BREWING COMPLETE! ☕\n\n" +
            "Your freshly brewed coffee is ready!\n\n" +
            "Next, collect an empty cup from the Cups on the table.";
    }
}

// ==================================
// 9. DRAW PETS
// ==================================

function drawPets() {

    pets.forEach(pet => {

        let img;

        if (pet.isMoving && animationFrame === 1) {

            img = pet.moveImages[pet.direction];

        } else {

            img = pet.images[pet.direction];

        }

        if (img.complete && img.naturalWidth > 0) {

            ctx.drawImage(
                img,
                pet.x,
                pet.y,
                64,
                64
            );

        }

    });

}

// ==================================
// 10. PET FOLLOWING SYSTEM
// ==================================

function updatePets() {

    // ==================================
    // 1. DETERMINE PET FORMATION
    // ==================================

    let slots = [];

    if (player.direction === "down") {

        slots = [
            { x: player.x - 35, y: player.y - 20 },
            { x: player.x + 35, y: player.y - 20 }
        ];

    } else if (player.direction === "up") {

        slots = [
            { x: player.x - 35, y: player.y + 65 },
            { x: player.x + 35, y: player.y + 65 }
        ];

    } else if (player.direction === "left") {

        slots = [
            { x: player.x + 60, y: player.y - 20 },
            { x: player.x + 60, y: player.y + 40 }
        ];

    } else if (player.direction === "right") {

        slots = [
            { x: player.x - 60, y: player.y - 20 },
            { x: player.x - 60, y: player.y + 40 }
        ];

    }

    // ==================================
    // 2. ASSIGN NEAREST PET TO EACH SLOT
    // ==================================

    const momo = pets.find(pet => pet.name === "Momo");
    const miffy = pets.find(pet => pet.name === "Miffy");

    if (!momo || !miffy) return;

    function distance(pet, slot) {

        return Math.hypot(
            pet.x - slot.x,
            pet.y - slot.y
        );

    }

    const normalCost =
        distance(momo, slots[0]) +
        distance(miffy, slots[1]);

    const swappedCost =
        distance(momo, slots[1]) +
        distance(miffy, slots[0]);

    if (momo.slotIndex === undefined) {

        momo.slotIndex =
            normalCost <= swappedCost ? 0 : 1;

        miffy.slotIndex = 1 - momo.slotIndex;

    } else if (swappedCost + 35 < normalCost) {

        momo.slotIndex = 1 - momo.slotIndex;
        miffy.slotIndex = 1 - miffy.slotIndex;

    } else if (normalCost + 35 < swappedCost) {

        momo.slotIndex = 0;
        miffy.slotIndex = 1;

    }

    // ==================================
    // 3. MOVE PETS USING A* PATHFINDING
    // ==================================

    pets.forEach(pet => {

        const target = slots[pet.slotIndex];

        // Find the nearest walkable destination
        const goal = findNearestWalkableCell(
            target.x,
            target.y
        );

        if (!goal) {
            pet.isMoving = false;
            return;
        }

        
        // ==================================
        // STABLE PATH RECALCULATION
        // ==================================

        const now = Date.now();

        // Check whether the destination has moved significantly
        const targetMoved =
            !Number.isFinite(pet.pathTargetX) ||
            Math.hypot(
                goal.x - pet.pathTargetX,
                goal.y - pet.pathTargetY
            ) > 64;

        // Check whether the previous path is finished
        const pathFinished =
            !pet.path ||
            pet.pathIndex >= pet.path.length;

        // Check whether the pet is still far from its destination
        const petFarFromGoal =
            Math.hypot(
                goal.x - pet.x,
                goal.y - pet.y
            ) > 24;

        // Only recalculate when necessary
        const canRecalculate =
            now - (pet.lastPathTime || 0) >= 500;

        const shouldRecalculate =
            !pet.path ||
            pet.path.length === 0 ||
            (
                canRecalculate &&
                (
                    (pathFinished && petFarFromGoal) ||
                    targetMoved
                )
            );

        if (shouldRecalculate) {

            pet.path = findPetPath(
                pet.x,
                pet.y,
                goal.x,
                goal.y
            );

            // Skip the first waypoint because it represents
            // the pet's current grid position
            pet.pathIndex =
                pet.path.length > 1 ? 1 : 0;

            pet.pathTargetX = goal.x;
            pet.pathTargetY = goal.y;

            pet.lastPathTime = now;

        }
        
        pet.isMoving = false;

        if (!pet.path || pet.path.length === 0) {
            return;
        }

        // Follow the calculated route
        while (pet.pathIndex < pet.path.length) {

            const waypoint = pet.path[pet.pathIndex];

            const dx = waypoint.x - pet.x;
            const dy = waypoint.y - pet.y;

            const distanceToWaypoint = Math.hypot(dx, dy);

            if (distanceToWaypoint < pet.speed) {

                pet.x = waypoint.x;
                pet.y = waypoint.y;

                pet.pathIndex++;

            } else {

                const moveX =
                    (dx / distanceToWaypoint) * pet.speed;

                const moveY =
                    (dy / distanceToWaypoint) * pet.speed;

                // Face the direction the pet is actually moving
                if (Math.abs(dx) > Math.abs(dy)) {
                    pet.direction = dx > 0 ? "right" : "left";
                } else {
                    pet.direction = dy > 0 ? "down" : "up";
                }

                pet.x += moveX;
                pet.y += moveY;

                pet.isMoving = true;

                break;
            }
        }

    });

}

// ==================================
// 11. DRAW PLAYER
// ==================================
function drawPlayer() {

    let img;

    // Chapter 2 outfit and accessory sprites
if (currentScene === "thriftShop" && thriftState.outfit) {

    const outfitSet = thriftPlayerImages[thriftState.outfit];

    if (outfitSet && outfitSet[player.direction]) {
        const outfitImage = outfitSet[player.direction];

        if (outfitImage.complete && outfitImage.naturalWidth > 0) {
            img = outfitImage;
        }
    }
}

    // Normal Chapter 1 coffee carrying sprites
    if (!img && coffeeState.holding) {

        const carryingSet = carryingImages[coffeeState.holding];

        if (carryingSet && carryingSet[player.direction]) {
            img = carryingSet[player.direction];
        }

    }

    // Walking animation
    if (!img && player.isMoving && animationFrame === 1) {
        img = playerMoveImages[player.direction];
    }

    // Normal idle sprite
    if (!img) {
        img = characters[player.direction];
    }

    if (img && img.complete && img.naturalWidth > 0) {

        // Preserve the original image proportions
        const aspectRatio =
            img.naturalWidth / img.naturalHeight;

        const drawHeight = player.height * 1.25;
        const drawWidth = drawHeight * aspectRatio;

        // Keep WXL centred within her movement area
        const drawX =
            player.x + (player.width - drawWidth) / 2;

        // Keep her feet aligned with the ground
        const drawY =
            player.y + player.height - drawHeight;

        ctx.drawImage(
            img,
            drawX,
            drawY,
            drawWidth,
            drawHeight
        );
    }
}

// ==================================
// 12. INTERACTION SYSTEM
// ==================================

const dialogue = document.getElementById("dialogue");
const dialogueText = document.getElementById("dialogueText");


// ==================================
// INTERACTION DETECTION
// ==================================

function getNearbyInteractable() {

    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    let nearest = null;
    let nearestDistance = Infinity;

    // ==================================
    // CHAPTER 2 — THRIFT SHOP DETECTION
    // ==================================

    if (currentScene === "thriftShop") {

        const thriftTargets = [
            { stage: 0, id: "clothingRack", name: "Browse the Clothing Racks", x: 150, y: 245, range: 170 },
            { stage: 1, id: "fittingRoom", name: "Enter the Fitting Room", x: 120, y: 510, range: 155 },
            { stage: 2, id: "handbag3", name: "Take the Handbag", x: 397, y: 285, range: 180 },
            { stage: 3, id: "kirby3", name: "Look at the Little Kirby", x: 615, y: 55, range: 175 },
            { stage: 4, id: "watch1", name: "Try the Watch", x: 615, y: 130, range: 175 },
            { stage: 5, id: "mirror", name: "Look in the Mirror", x: 540, y: 110, range: 155 },
            { stage: 6, id: "vinyl", name: "Play a Record", x: 630, y: 280, range: 180 },
            { stage: 7, id: "camera2", name: "Take the Camera", x: 650, y: 90, range: 175 },
            { stage: 8, id: "viewMemories", name: "Look Through the Photos", x: 650, y: 90, range: 175 },
            { stage: 9, id: "cashier", name: "Visit the Cashier", x: 820, y: 240, range: 175 }
        ];

        const target = thriftTargets.find(
            item => item.stage === thriftState.stage
        );

        if (target) {

            const distance = Math.hypot(
                playerCenterX - target.x,
                playerCenterY - target.y
            );

            if (distance <= target.range) {

                nearest = {
                    ...target,
                    type: "thriftItem"
                };

                nearestDistance = distance;
            }
        }
    }

    // Coffee objects only exist in Chapter 1
    if (currentScene === "coffeeShop") {
        coffeeItems.forEach(item => {

            // Hide objects that have been collected
            if (item.id === "beans" && coffeeState.beansCollected) return;
            if (item.id === "cups" && coffeeState.cupCollected) return;
            if (item.id === "kettle" && coffeeState.kettleCollected) return;

            // Drinking is now available at all chairs,
            // not at the old fixed drinking location.
            if (item.id === "drinkCoffee") return;

            if (
                item.id === "exitDoor" &&
                !coffeeState.drankCoffee
            ) return;

            const distance = Math.hypot(
                playerCenterX - (item.x + item.width / 2),
                playerCenterY - (item.y + item.height / 2)
            );

            if (distance <= item.range && distance < nearestDistance) {

                nearest = {
                    ...item,
                    type: "coffeeItem"
                };

                nearestDistance = distance;
            }
    });
}


    // ==================================
    // DRINK ICED AMERICANO AT ANY CHAIR
    // ==================================

    if (
        coffeeState.holding === "icedAmericano" &&
        !coffeeState.drankCoffee
    ) {

        const seatingSpots = [
            { x: 670, y: 120 },
            { x: 730, y: 120 },

            { x: 670, y: 250 },
            { x: 730, y: 250 },

            { x: 670, y: 320 },
            { x: 730, y: 320 },

            { x: 670, y: 448 },
            { x: 730, y: 448 }
        ];

        seatingSpots.forEach((chair, index) => {

            const chairCenterX = chair.x + 22.5;
            const chairCenterY = chair.y + 20;

            const distance = Math.hypot(
                playerCenterX - chairCenterX,
                playerCenterY - chairCenterY
            );

            if (
                distance <= 85 &&
                distance < nearestDistance
            ) {

                nearest = {
                    id: "drinkAtChair",
                    name: "Sit and Enjoy Your Coffee",
                    chairNumber: index + 1,
                    type: "coffeeItem"
                };

                nearestDistance = distance;
            }
        });
    }

    // Pet introductions remain available only once
    pets.forEach(pet => {

        if (pet.hasInteracted) return;

        const distance = Math.hypot(
            playerCenterX - (pet.x + 32),
            playerCenterY - (pet.y + 32)
        );

        if (distance <= 90 && distance < nearestDistance) {

            nearest = {
                name: pet.name,
                message: pet.name === "Momo"
                    ? "Woof! Momo is happy to see you! 🐶"
                    : "Miffy is quietly hopping around you! 🐰",
                petReference: pet,
                type: "pet"
            };

            nearestDistance = distance;
        }
    });

    return nearest;
}

// ==================================
// DRAW INTERACTION NOTIFICATION
// ==================================

function drawInteractionPrompt() {

    if (thriftState.romanceStarted) return;

    // Don't show notification while dialogue is open
    if (!dialogue.classList.contains("hidden")) {
        return;
    }

    const nearbyObject = getNearbyInteractable();

    if (!nearbyObject) {
        return;
    }

    const message =
        "Interact: " + nearbyObject.name;

    const keyLabel = "E";

    ctx.save();

    ctx.font = "bold 14px Georgia";

    const messageWidth =
        ctx.measureText(message).width;

    const boxWidth = messageWidth + 55;
    const boxHeight = 34;

    // Position above player's character
    const boxX =
        player.x + player.width / 2 - boxWidth / 2;

    const boxY = Math.max(8, player.y - 48);

    // Notification background
    ctx.fillStyle = "#49352F";
    ctx.fillRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    // Notification border
    ctx.strokeStyle = "#D8B68D";
    ctx.lineWidth = 2;

    ctx.strokeRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    // E key background
    ctx.fillStyle = "#E8D2A9";

    ctx.fillRect(
        boxX + 6,
        boxY + 5,
        24,
        24
    );

    // E key text
    ctx.fillStyle = "#49352F";
    ctx.font = "bold 15px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
        keyLabel,
        boxX + 18,
        boxY + 17
    );

    // Interaction message
    ctx.fillStyle = "#FFF2DB";
    ctx.font = "bold 13px Georgia";
    ctx.textAlign = "left";

    ctx.fillText(
        message,
        boxX + 37,
        boxY + 17
    );

    ctx.restore();
}

// ==================================
// COFFEE MAKING SYSTEM
// ==================================

const coffeeState = {
    step: 0,
    holding: null,

    beansCollected: false,

    grinder: "empty",
    dripper: "empty",

    kettleCollected: false,
    cupCollected: false,

    refrigeratorOpen: false,
    hasIce: false,
    completed: false,

    drankCoffee: false,
    chapter1Complete: false
};

// ==================================
// CHAPTER / SCENE MANAGEMENT
// ==================================

let currentScene = "coffeeShop";
let pendingChapter2Transition = false;
// DEVELOPMENT MODE
const DEV_MODE = true;

// ==================================
// CHAPTER 2 PROGRESS
// ==================================

const thriftState = {
    stage: 0,
    outfit: null,
    kirbysCollected: [],
    mirrorRevealed: false,
    musicPlayed: false,
    cameraCollected: false,
    galleryOpen: false,
    completed: false,
    romanceStarted: false,
    romancePhase: "idle",
    romancePhaseStart: 0,
    romanceWalking: false,
    romanceFinished: false
};

// ==================================
// ROMANTIC PROPOSAL WINDOW
// ==================================

const proposalWindow = document.createElement("div");

proposalWindow.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 20000;
    display: none;
    justify-content: center;
    align-items: center;
    background: rgba(25, 18, 18, 0.65);
`;

proposalWindow.innerHTML = `
    <div style="
        width: 80%;
        max-width: 520px;
        padding: 30px;
        text-align: center;
        background: #3b2b23;
        border: 4px solid #c69b70;
        border-radius: 15px;
        color: #fff0dc;
        font-family: Georgia, serif;
    ">
        <h2 style="color:#f3c5c5;">One Little Question ♡</h2>

        <p style="font-size:18px; line-height:1.8;">
            From making coffee together to finding little treasures,
            every moment with you has become something special.<br><br>

            I don't just want to create memories with you in this little game.
            I want to create them with you in real life too.<br><br>

            <strong>Will you be my girlfriend? ♡</strong>
        </p>

        <button id="yesButton1" style="
            padding:12px 28px;
            margin:8px;
            background:#edc99e;
            border:0;
            border-radius:8px;
            cursor:pointer;
            font-weight:bold;
        ">Yes ❤️</button>

        <button id="yesButton2" style="
            padding:12px 28px;
            margin:8px;
            background:#edc99e;
            border:0;
            border-radius:8px;
            cursor:pointer;
            font-weight:bold;
        ">Yes, of course! ❤️</button>
    </div>
`;

document.body.appendChild(proposalWindow);

function showProposal() {
    proposalWindow.style.display = "flex";
}

function hideProposal() {
    proposalWindow.style.display = "none";
}

document.getElementById("yesButton1").addEventListener("click", startRomanticEnding);
document.getElementById("yesButton2").addEventListener("click", startRomanticEnding);

// ==================================
// ROMANTIC ENDING SEQUENCE
// ==================================

let romanceX = 390;
let romanceY = 350;

function startRomanticEnding() {

    hideProposal();

    thriftState.romanceStarted = true;
    thriftState.romancePhase = "looking";
    thriftState.romancePhaseStart = Date.now();

    thriftState.romanceWalking = false;

    // Stop keyboard movement
    player.isMoving = false;

    // Hide the pets during the romantic scene
    pets.forEach(pet => {
        pet.isMoving = false;
        pet.path = [];
    });
}

function updateRomanticEnding() {

    if (!thriftState.romanceStarted) return;

    const elapsed = Date.now() - thriftState.romancePhaseStart;

    // PHASE 1 — LOOKING AT EACH OTHER
    if (
        thriftState.romancePhase === "looking" &&
        elapsed >= 1800
    ) {
        thriftState.romancePhase = "lookingCloser";
        thriftState.romancePhaseStart = Date.now();
    }

    // PHASE 2 — CLOSER
    else if (
        thriftState.romancePhase === "lookingCloser" &&
        elapsed >= 1800
    ) {
        thriftState.romancePhase = "aboutKissing";
        thriftState.romancePhaseStart = Date.now();
    }

    // PHASE 3 — ABOUT TO KISS
    else if (
        thriftState.romancePhase === "aboutKissing" &&
        elapsed >= 1800
    ) {
        thriftState.romancePhase = "kissing";
        thriftState.romancePhaseStart = Date.now();
    }

    // PHASE 4 — KISSING
    else if (
        thriftState.romancePhase === "kissing" &&
        elapsed >= 2500
    ) {
        thriftState.romancePhase = "holdingHands";
        thriftState.romancePhaseStart = Date.now();
    }

    // PHASE 5 — HOLDING HANDS
    else if (
        thriftState.romancePhase === "holdingHands" &&
        elapsed >= 1800
    ) {
        thriftState.romancePhase = "walking";
        thriftState.romanceWalking = true;
    }

    // PHASE 6 — AUTOMATIC WALK TO THE DOOR
    else if (thriftState.romancePhase === "walking") {

        const targetX = 405;
        const targetY = 465;
        const speed = 1.5;

        const dx = targetX - romanceX;
        const dy = targetY - romanceY;

        const distance = Math.hypot(dx, dy);

        if (distance > speed) {

            romanceX += (dx / distance) * speed;
            romanceY += (dy / distance) * speed;

        } else {

            romanceX = targetX;
            romanceY = targetY;

            thriftState.romancePhase = "finished";
            thriftState.romanceWalking = false;
            thriftState.romanceFinished = true;
            thriftState.completed = true;
        }
    }
}

// ==================================
// ROMANTIC ENDING — MOMO & MIFFY FOLLOW
// ==================================

function updateRomanticPets() {

    if (!thriftState.romanceStarted) return;

    // Only move pets during the couple's walking phase
    if (thriftState.romancePhase !== "walking") {
        pets.forEach(pet => {
            pet.isMoving = false;
        });
        return;
    }

    // Both pets follow behind the couple
    const petTargets = [
        {
            x: romanceX - 65,
            y: romanceY + 45
        },
        {
            x: romanceX + 75,
            y: romanceY + 45
        }
    ];

    pets.forEach((pet, index) => {

        const target = petTargets[index];

        const dx = target.x - pet.x;
        const dy = target.y - pet.y;

        const distance = Math.hypot(dx, dy);

        const speed = 2;

        if (distance > 5) {

            const moveX = (dx / distance) * speed;
            const moveY = (dy / distance) * speed;

            pet.x += moveX;
            pet.y += moveY;

            pet.isMoving = true;

            // Face the direction of movement
            if (Math.abs(dx) > Math.abs(dy)) {
                pet.direction = dx > 0 ? "right" : "left";
            } else {
                pet.direction = dy > 0 ? "down" : "up";
            }

        } else {

            pet.isMoving = false;
        }
    });
}

// ==================================
// DRAW ROMANTIC ENDING
// ==================================

function drawRomanticEnding() {

    if (!thriftState.romanceStarted) return;

    let img = null;

    switch (thriftState.romancePhase) {

        case "looking":
            img = romanceImages.looking;
            break;

        case "lookingCloser":
            img = romanceImages.lookingCloser;
            break;

        case "aboutKissing":
            img = romanceImages.aboutKissing;
            break;

        case "kissing":
            img = romanceImages.kissing;
            break;

        case "holdingHands":
            img = romanceImages.holdingHands;
            break;

        case "walking":
            img = romanceImages.holdingHandsMove;
            break;

        case "finished":
            img = romanceImages.holdingHands;
            break;
    }

    if (img && img.complete && img.naturalWidth > 0) {

        const aspectRatio = img.naturalWidth / img.naturalHeight;
        const height = 150;
        const width = height * aspectRatio;

        ctx.drawImage(
            img,
            romanceX,
            romanceY,
            width,
            height
        );
    }

    // ENDING BANNER
    if (thriftState.romanceFinished) {

        ctx.save();

        // Banner background
        ctx.fillStyle = "rgba(59, 43, 35, 0.95)";
        ctx.fillRect(160, 115, 640, 110);

        // Banner border
        ctx.strokeStyle = "#E8C49A";
        ctx.lineWidth = 4;
        ctx.strokeRect(160, 115, 640, 110);

        // Ending message
        ctx.fillStyle = "#FFF0DC";
        ctx.font = "bold 30px Georgia";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "Happy Beginning of Two of Us ♡",
            480,
            170
        );

        ctx.restore();
    }
}

// ==================================
// INTERACTIVE COFFEE OBJECTS
// ==================================

const coffeeItems = [
    {
        id: "beans",
        name: "Coffee Beans",
        x: 115,
        y: 175,
        width: 40,
        height: 48,
        range: 110
    },
    {
        id: "cups",
        name: "Cups",
        x: 170,
        y: 180,
        width: 48,
        height: 48,
        range: 110
    },
    {
        id: "grinder",
        name: "Empty Grinder",
        x: 230,
        y: 170,
        width: 55,
        height: 52,
        range: 110
    },
    {
        id: "dripper",
        name: "Empty Coffee Dripper",
        x: 310,
        y: 175,
        width: 50,
        height: 52,
        range: 110
    },
    {
        id: "kettle",
        name: "Gooseneck Kettle",
        x: 385,
        y: 170,
        width: 55,
        height: 56,
        range: 110
    },
    {
        id: "refrigerator",
        name: "Refrigerator",
        x: 420,
        y: 70,
        width: 90,
        height: 120,
        range: 110
    },
    {
        id: "drinkCoffee",
        name: "Enjoy Your Iced Americano",
        x: 650,
        y: 300,
        width: 80,
        height: 40,
        range: 110
    },
    {
        id: "exitDoor",
        name: "Leave the Coffee Shop",
        x: 430,
        y: 530,
        width: 100,
        height: 40,
        range: 100
    }
];

// ==================================
// GRINDER ANIMATION CONTROLLER
// ==================================

const grinderAnimation = {
    active: false,

    frames: [
        "grinder1",
        "grinder5",
        "grinder7",
        "grinder10"
    ],

    currentFrame: "grinder1",
    frameIndex: 0,

    frameDuration: 450,
    lastFrameTime: 0
};

// ==================================
// DRIPPER BREWING ANIMATION
// ==================================

const dripperAnimation = {
    active: false,
    startTime: 0,
    duration: 3000
};

// ==================================
// ICE ANIMATION CONTROLLER
// ==================================

const iceAnimation = {
    active: false,
    startTime: 0,
    duration: 1500
};

function interact() {

    const nearest = getNearbyInteractable();

    if (!nearest) return;

    // ==================================
    // PET INTERACTION
    // ==================================

    if (nearest.type === "pet") {

        dialogueText.textContent = nearest.message;

        nearest.petReference.hasInteracted = true;

    }

    // CHAPTER 2 — VINTAGE SHOP INTERACTION
    else if (nearest.type === "thriftItem") {

        // STEP 1 — FIND THE HIDDEN CHEONGSAM
        if (nearest.id === "clothingRack" && thriftState.stage === 0) {

            thriftState.outfit = "cheongsamCarry";
            thriftState.stage = 1;

            dialogueText.textContent =
                "Among all these beautiful clothes, one piece seems to be waiting just for you. ♡";

        }

        // STEP 2 — CHANGE IN THE FITTING ROOM
        else if (nearest.id === "fittingRoom" && thriftState.stage === 1) {

            thriftState.outfit = "cheongsamWear";
            thriftState.stage = 2;

            dialogueText.textContent =
                "A perfect fit! You look lovely in this little cheongsam. ♡";

        }

        // STEP 3 — PICK HANDBAG 3
        else if (nearest.id === "handbag3" && thriftState.stage === 2) {

            thriftState.outfit = "handbag";
            thriftState.stage = 3;

            dialogueText.textContent =
                "Every outfit needs the perfect little handbag. ♡";

        }

        // STEP 4 — ATTACH KIRBY 3
        else if (nearest.id === "kirby3" && thriftState.stage === 3) {

            thriftState.outfit = "kirby";
            thriftState.kirbysCollected.push("kirby3");
            thriftState.stage = 4;

            dialogueText.textContent =
                "A little pink friend to accompany you on your adventures!";

        }

        // STEP 5 — PICK WATCH 1
        else if (nearest.id === "watch1" && thriftState.stage === 4) {

            thriftState.outfit = "watch";
            thriftState.stage = 5;

            dialogueText.textContent =
                "One little detail makes the whole outfit complete. ♡";

        }

        // STEP 6 — LOOK IN THE MIRROR
        else if (nearest.id === "mirror" && thriftState.stage === 5) {

            thriftState.mirrorRevealed = true;
            thriftState.stage = 6;

            dialogueText.textContent =
                "哇~~我的宝贝怎么那么漂亮啊~~♡\n\n" +
                "在我心目中，不管怎么样你都是最漂亮的，就算是第一次见面，你考完试素颜见我，我还是被你迷住了 " +
                "希望你可以一直这样做自己。\n\n" +
                "你说你喜欢Thrifting，所以我做了一间vintage shop，希望你可以有寻宝的体验。" +
                "在现实中，我也会和你一起去你想去的地方，买你想买的东西，吃你想吃的食物，做你想做的事情。希望你可以给我这个机会♡ \n\n" +
                "你先继续你的寻宝体验吧！嘻嘻 " ;
        }

        // STEP 7 — PLAY VINYL
        else if (nearest.id === "vinyl" && thriftState.stage === 6) {

            thriftState.musicPlayed = true;
            thriftState.stage = 7;

            dialogueText.textContent =
                "A familiar melody fills the little shop... ♡\n\n" +
                "Five songs, just for you. Take your time and enjoy the music.";

            // STOP BGM AND START THE FIVE-SONG PLAYLIST
            startVinylSession();

        }

        // STEP 8 — TAKE CAMERA 2
        else if (nearest.id === "camera2" && thriftState.stage === 7) {

            // STOP VINYL AND RESUME BACKGROUND MUSIC
            finishVinylSession();

            thriftState.cameraCollected = true;
            thriftState.outfit = "camera";
            thriftState.stage = 8;

            dialogueText.textContent =
                "What a lovely camera! ♡\n\n" +
                "I wonder what memories it might hold...";

        }

        // STEP 9 — VIEW MEMORIES
        else if (nearest.id === "viewMemories" && thriftState.stage === 8) {

            thriftState.galleryOpen = true;
            thriftState.stage = 9;

            dialogueText.textContent =
                "Some moments are too precious to forget. ♡\n\n" +
                "Every picture holds a little piece of our story.\n\n" +
                "Come, let's look at our little memories together. ♡";

            // Open the memory video after closing the dialogue
        }

        // STEP 10 — CASHIER AND CONFESSION
        else if (nearest.id === "cashier" && thriftState.stage === 9) {

            thriftState.stage = 10;

            dialogue.classList.add("hidden");

            showProposal();
            return;
        }

    }

    // ==================================
    // COFFEE ITEM INTERACTION
    // ==================================

    else if (nearest.type === "coffeeItem") {

        // STEP 1: COLLECT COFFEE BEANS
        if (
            nearest.id === "beans" &&
            coffeeState.step === 0 &&
            !coffeeState.holding
        ) {

            coffeeState.holding = "beans";
            coffeeState.beansCollected = true;

            coffeeState.step = 1;

            dialogueText.textContent =
                "STEP 1 — COLLECT THE COFFEE BEANS ☕\n\n" +
                "Fresh coffee beans collected!\n\n" +
                "Now bring them to the empty manual grinder.";

        }

        // STEP 2: PUT BEANS INTO THE GRINDER
        else if (
            nearest.id === "grinder" &&
            coffeeState.step === 1 &&
            coffeeState.holding === "beans"
        ) {

            // WXL puts the beans into the grinder
            coffeeState.holding = null;

            // Start the grinder animation
            coffeeState.grinder = "grinding";

            grinderAnimation.active = true;
            grinderAnimation.frameIndex = 0;
            grinderAnimation.currentFrame = "grinder1";
            grinderAnimation.lastFrameTime = Date.now();

            coffeeState.step = 2;

            dialogueText.textContent =
                "STEP 2 — GRIND THE BEANS ☕\n\n" +
                "The coffee beans are inside the grinder.\n\n" +
                "Watch the grinder turn as the beans become fresh coffee powder...";
        }

        else if (
            nearest.id === "grinder" &&
            coffeeState.step === 2 &&
            coffeeState.grinder === "groundReady" &&
            !coffeeState.holding
        ) {

            // WXL collects the ground coffee powder
            coffeeState.holding = "powder";

            // The grinder is now empty
            coffeeState.grinder = "empty";

            coffeeState.step = 3;

            dialogueText.textContent =
                "STEP 3 — COLLECT THE COFFEE POWDER\n\n" +
                "Perfect! The coffee beans are now freshly ground.\n\n" +
                "Take the powder to the empty coffee dripper.";
        }

        // STEP 4: PUT COFFEE POWDER INTO THE DRIPPER
        else if (
            nearest.id === "dripper" &&
            coffeeState.step === 3 &&
            coffeeState.holding === "powder"
        ) {

            // WXL places the powder into the dripper
            coffeeState.holding = null;

            // Change the dripper appearance
            coffeeState.dripper = "powder";

            // Move to the next stage
            coffeeState.step = 4;

            dialogueText.textContent =
                "STEP 4 — PREPARE THE COFFEE DRIPPER ☕\n\n" +
                "Great! The freshly ground coffee powder is now inside the dripper.\n\n" +
                "Next, collect the Gooseneck Kettle to prepare the hot water.";
        }

        // STEP 5: COLLECT THE GOOSENECK KETTLE
        else if (
            nearest.id === "kettle" &&
            coffeeState.step === 4 &&
            !coffeeState.holding
        ) {

            coffeeState.holding = "kettle";

            coffeeState.kettleCollected = true;

            coffeeState.step = 5;

            dialogueText.textContent =
                "STEP 5 — COLLECT THE GOOSENECK KETTLE ☕\n\n" +
                "Now you're holding the kettle!\n\n" +
                "Bring it to the coffee dripper to pour the hot water.";
        }

        // STEP 6: POUR HOT WATER INTO THE DRIPPER
        else if (
            nearest.id === "dripper" &&
            coffeeState.step === 5 &&
            coffeeState.holding === "kettle" &&
            coffeeState.dripper === "powder"
        ) {

            // WXL pours water into the dripper
            coffeeState.holding = null;

            // Return kettle to the table
            coffeeState.kettleCollected = false;

            // Start brewing animation
            coffeeState.dripper = "processing";

            dripperAnimation.active = true;
            dripperAnimation.startTime = Date.now();

            dialogueText.textContent =
                "STEP 6 — POUR HOT WATER ☕\n\n" +
                "Carefully pour hot water over the freshly ground coffee.\n\n" +
                "Watch as your coffee slowly brews...";
        }

        // STEP 7: COLLECT AN EMPTY CUP
        else if (
            nearest.id === "cups" &&
            coffeeState.step === 6 &&
            !coffeeState.holding
        ) {

            coffeeState.holding = "emptyCup";

            coffeeState.cupCollected = true;

            coffeeState.step = 7;

            dialogueText.textContent =
                "STEP 7 — COLLECT AN EMPTY CUP ☕\n\n" +
                "Take one clean cup from the table.\n\n" +
                "Now bring it to the coffee dripper to collect your freshly brewed coffee.";
        }

        // STEP 8: COLLECT THE HOT AMERICANO
        else if (
            nearest.id === "dripper" &&
            coffeeState.step === 7 &&
            coffeeState.holding === "emptyCup" &&
            coffeeState.dripper === "done"
        ) {

            // The empty cup becomes a hot Americano
            coffeeState.holding = "hotAmericano";

            coffeeState.step = 8;

            dialogueText.textContent =
                "STEP 8 — COLLECT YOUR HOT AMERICANO ☕\n\n" +
                "The freshly brewed coffee is now in your cup!\n\n" +
                "Next, head to the refrigerator to prepare the ice.";
        }

        
        // REFRIGERATOR: OPEN / CLOSE AND ADD ICE
        else if (nearest.id === "refrigerator") {

            // Toggle the refrigerator door every time E is pressed
            coffeeState.refrigeratorOpen =
                !coffeeState.refrigeratorOpen;

            // Only add ice when opening the fridge
            // while holding a hot Americano for the first time
            if (
                coffeeState.refrigeratorOpen &&
                coffeeState.holding === "hotAmericano" &&
                !coffeeState.hasIce &&
                !iceAnimation.active
            ) {

                iceAnimation.active = true;
                iceAnimation.startTime = Date.now();

                coffeeState.step = 10;

                dialogueText.textContent =
                    "ADDING ICE TO YOUR COFFEE 🧊\n\n" +
                    "The refrigerator is open!\n\n" +
                    "Adding ice to your freshly brewed Americano...";

                dialogue.classList.remove("hidden");

            } else {

                // Opening or closing the fridge does not
                // trigger another ice animation
                dialogue.classList.add("hidden");

            }

            return;
        }

        // DRINK THE ICED AMERICANO
        else if (
            nearest.id === "drinkAtChair" &&
            coffeeState.holding === "icedAmericano" &&
            !coffeeState.drankCoffee
        ) {

            coffeeState.holding = null;
            coffeeState.drankCoffee = true;

            dialogueText.textContent =
                "Yayyyy宝贝完成了自己的手作冰美式！ ☕\n\n" +
                "我记得你说你的小小愿望是开一家咖啡店，我现在还没有能力实现它，只好做一个虚拟的咖啡馆给你想象一下哈哈哈哈哈，希望你会喜欢 ♡\n\n" +
                "我也希望有一天，我能成为那个陪在你身边的人，记得你喜欢的味道，每天都为你准备你爱的咖啡，也会让你实现咖啡自由。♡\n\n" +
                "品尝完咖啡后，我还想带你去一个地方逛逛 嘻嘻♡";
        }

        // LEAVE COFFEE SHOP — ENTER CHAPTER 2
        else if (
            nearest.id === "exitDoor" &&
            coffeeState.drankCoffee
        ) {

            coffeeState.chapter1Complete = true;

            pendingChapter2Transition = true;

            dialogueText.textContent =
                "CHAPTER 1 COMPLETE ♡\n\n" +
                "Thank you for sharing a cup of coffee with me.\n\n" +
                "But wait... there's another place I'd love to show you.\n\n" +
                "Let's visit a little vintage shop! ♡";
        }

        // WRONG ITEM OR WRONG ORDER
        else {

            const instructions = {
                0: "Let's start by collecting the coffee beans first! ☕",

                1: coffeeState.holding === "beans"
                    ? "You are holding the coffee beans!\n\nFind the Empty Grinder and place them inside."
                    : "Collect the coffee beans first.",

                2: coffeeState.grinder === "grinding"
                    ? "The coffee beans are being ground. Please wait..."
                    : "The coffee powder is ready!\n\nCollect it from the grinder.",

                3: "You have the coffee powder!\n\nBring it to the empty coffee dripper.",

                4: "Collect the Gooseneck Kettle to prepare the hot water.",

                5: "Bring the Gooseneck Kettle to the coffee dripper and pour the hot water.",

                6: "BREWING COMPLETE! ☕\n\nYour coffee is ready!\n\nCollect an empty cup from the Cups station.",

                7: "You have an empty cup!\n\nBring it to the coffee dripper to collect your freshly brewed Americano.",

                8: "Your Hot Americano is ready!\n\nHead to the refrigerator to add ice.",

                9: "Your coffee is ready for ice! 🧊\n\nInteract with the refrigerator to add ice.",

                10: "The ice is being added to your coffee. Please wait...",

                11: "Your Iced Americano is ready! ❤️"
            };

            dialogueText.textContent =
                instructions[coffeeState.step] ||
                "Continue preparing your favourite coffee! ☕";
        }

    }

    dialogue.classList.remove("hidden");
}

document.getElementById("closeDialogue").addEventListener("click", () => {

    dialogue.classList.add("hidden");
    // OPEN MEMORY VIDEO AFTER STEP 9 DIALOGUE
    if (
        currentScene === "thriftShop" &&
        thriftState.stage === 9 &&
        thriftState.galleryOpen
    ) {
        openMemoryGallery();
    }
    // RESTORE ORIGINAL MIRROR AFTER MIRROR DIALOGUE
    if (
        currentScene === "thriftShop" &&
        thriftState.stage === 6 &&
        thriftState.mirrorRevealed
    ) {
        thriftState.mirrorRevealed = false;
    }

    if (pendingChapter2Transition) {

        pendingChapter2Transition = false;

        // Change scene
        currentScene = "thriftShop";

        // Move WXL to the shop entrance
        player.x = 448;
        player.y = 440;
        player.direction = "up";

        // Bring Momo and Miffy into the new room
        pets[0].x = 380;
        pets[0].y = 430;

        pets[1].x = 510;
        pets[1].y = 430;

        // Reset pet paths
        pets.forEach(pet => {
            pet.path = [];
            pet.pathIndex = 0;
            pet.pathGoalKey = null;
            pet.lastPathTime = 0;
        });

        // Welcome dialogue
        dialogueText.textContent =
            "CHAPTER 2 — THE VINTAGE SHOP ♡\n\n" +
            "Welcome to this little vintage shop!\n\n" +
            "Take your time exploring. Maybe you'll find something special...";

        dialogue.classList.remove("hidden");
    }
});

// ==================================
// 13. GAME LOOP
// ==================================

function gameLoop() {

    const now = Date.now();

    // Alternate between idle and moving images
    if (now - lastFrameSwitch >= animationSpeed) {

        animationFrame = 1 - animationFrame;

        lastFrameSwitch = now;

    }

    update();

    updateRomanticEnding();

    updateGrinderAnimation();

    updateDripperAnimation();

    updateIceAnimation();

    // Normal pet following or romantic ending pet following
    if (thriftState.romanceStarted) {
        updateRomanticPets();
    } else {
        updatePets();
    }

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawWorld();

    // Draw plants behind WXL
    if (currentScene === "coffeeShop") {
        drawCoffeePlantsBehindPlayer();
    }

    // Check whether WXL is inside the kitchen
    const playerFeetY = player.y + player.height;

    const isInsideKitchen = playerFeetY <= 275;

    if (isInsideKitchen) {

        drawPets();

        // Hide individual WXL during the romantic ending
        if (!thriftState.romanceStarted) {
            drawPlayer();
            // Draw plants in front of WXL
            if (currentScene === "coffeeShop") {
                drawCoffeePlantsInFrontPlayer();
            }
        }

        if (currentScene === "coffeeShop") {
            drawCoffeeStationForeground();
        }

    } else {

        if (currentScene === "coffeeShop") {
            drawCoffeeStationForeground();
        }

        drawPets();

        // Hide individual WXL during the romantic ending
        if (!thriftState.romanceStarted) {
            drawPlayer();
            // Draw plants in front of WXL
            if (currentScene === "coffeeShop") {
                drawCoffeePlantsInFrontPlayer();
            }
        }

        if (currentScene === "coffeeShop") {
            drawCoffeeForegroundObjects();
        }
    }

    // THRIFT SHOP DEPTH LAYER
    if (currentScene === "thriftShop") {
        drawThriftShopForegroundObjects();
    }

    drawIceAnimation();

    // Draw the couple and romantic ending on top of the shop
    drawRomanticEnding();
    
    // CLOTHING RACK DEPTH LAYER
    if (currentScene === "thriftShop" && !thriftState.romanceStarted) {
        drawThriftShopRackForeground();
    }

    drawInteractionPrompt();

    requestAnimationFrame(gameLoop);

}

gameLoop();

