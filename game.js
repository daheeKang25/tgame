// game turtle src
const turtleImages = {
    cry: './images/side_t/side_cry.png',
    default: './images/side_t/side_default.png',
    smile: './images/side_t/side_openmouth.PNG',
    happy: './images/side_t/side_happyheart.png'
};

// story turtle src
const turtleStoryImagePaths = {
    cry: './images/front_t/default_cry_closemouth.PNG',
    smile: './images/front_t/default_smile_closemouth.PNG',
    default: './images/front_t/default.png',
    surprise: './images/front_t/default_surprised.png',
    glasses: './images/front_t/glasses.png'
};

// 게임 상태
let currentStory = 0;
let currentStage = 1;
let hearts = 3;
let isGamePaused = false;
let currentItem = null;

const stories = [
    { text: "해변에서 태어난 아기 바다거북이... 🐣\n그런데 엄마가 보이지 않아요!", image: "default" },
    { text: "큰 파도가 아기 거북이를 \n 엄마와 떨어지게 만들었어요. 😢", image: "cry" },
    { text: "하지만 용기를 내서 \n엄마를 찾아 바다로 떠나기로 했어요! 💪", image: "smile" },
    { text: "와! 바다는 정말 아름다워요!\n하지만... 무언가 이상한 것들이 떠다니네요?", image: "surprise" },
    { text: "무엇을 먹고, 무엇을 피해야 할까요?\n똑똑한 선택으로 엄마를 만나러 가요! 🌊", image: "glasses" }
];

const items = [
    { type: "jellyfish1", isGood: true, image: "./images/icon/jellyfish_icon.PNG", questionImage: "./images/question/jelly1.png"},
    { type: "jellyfish2", isGood: true, image: "./images/icon/jellyfish_icon.PNG", questionImage: "./images/question/jelly2.png"},
    { type: "bag1", isGood: false, image: "./images/icon/plasticbag_icon.PNG", questionImage: "./images/question/plasticbag1.png"},
    { type: "bag2", isGood: false, image: "./images/icon/plasticbag_icon.PNG", questionImage: "./images/question/plasticbag2.png"},
    { type: "jellyfish3", isGood: true, image: "./images/icon/jellyfish_icon.PNG", questionImage: "./images/question/jelly3.png"},
    { type: "bag3", isGood: false, image: "./images/icon/plasticbag_icon.PNG", questionImage: "./images/question/plasticbag3.png"},
    { type: "bag4", isGood: false, image: "./images/icon/plasticbag_icon.PNG", questionImage: "./images/question/plasticbag4.png"},
    { type: "jellyfish4", isGood: true, image: "./images/icon/jellyfish_icon.PNG", questionImage: "./images/question/jelly4.png"}
];

// 타자기 효과 함수
function typeWriter(text, Element, speed = 50) {
    Element.textContent = '';
    Element.classList.add('typing');

    let index = 0;

    function type() {
        if (index < text.length) {
            Element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            Element.classList.remove('typing');
        }
    }

    type();
}

function startStory() {
    showScreen('storyScreen');
    currentStory = 0;
    updateStory();
}

function updateStory() {
    const story = stories[currentStory];
    const storyElement = document.getElementById('storyText');

    // 타자기 효과 적용
    typeWriter(story.text, storyElement, 30);

    document.getElementById('storyTurtle').src = turtleStoryImagePaths[story.image];
    
    if (story.image === "cry" || story.image === "smile" || story.image === "glasses") {
        document.getElementById('storyTurtle').classList.add('shake');
        setTimeout(() => {
            document.getElementById('storyTurtle').classList.remove('shake');
        }, 500);
    }

    document.getElementById('prevBtn').disabled = currentStory === 0;
    document.getElementById('nextBtn').textContent = 
        currentStory === stories.length - 1 ? "게임 시작! 🎮" : "다음 →";
}

function nextStory() {
    if (currentStory < stories.length - 1) {
        currentStory++;
        updateStory();
    } else {
        startGame();
    }
}

function previousStory() {
    if (currentStory > 0) {
        currentStory--;
        updateStory();
    }
}

function skipStory() {
    startGame();
}

function startGame() {
    showScreen('gameScreen');
    document.getElementById('playerTurtle').src = turtleImages.default;
    currentStage = 1;
    hearts = 3;
    isGamePaused = false;
    updateHearts();
    updateStage();
    // 바닷속 효과
    createWaterEffect();
    createBubbles();
    createLightRays();
    createFishShadows();

    setTimeout(() => spawnItem(), 1000);
}

// 바닷속 효과 생성 함수들
function createWaterEffect() {
    const gameCanvas = document.getElementById('gameCanvas');
    
    // 물결 오버레이
    const waterOverlay = document.createElement('div');
    waterOverlay.className = 'water-overlay';
    gameCanvas.appendChild(waterOverlay);
}

function createBubbles() {
    const gameCanvas = document.getElementById('gameCanvas');
    
    setInterval(() => {
        if (!isGamePaused && currentStage <= 8) {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            
            // 랜덤한 크기 (10px ~ 30px)
            const size = Math.random() * 20 + 20;
            bubble.style.width = size + 'px';
            bubble.style.height = size + 'px';
            
            // 랜덤한 위치
            bubble.style.left = Math.random() * 100 + '%';
            
            // 랜덤한 상승 속도 (3초 ~ 8초)
            const duration = Math.random() * 5 + 3;
            bubble.style.animationDuration = duration + 's';
            
            // 랜덤한 좌우 흔들림
            const drift = (Math.random() - 0.5) * 100;
            bubble.style.setProperty('--bubble-drift', drift + 'px');
            
            gameCanvas.appendChild(bubble);
            
            // 애니메이션 끝나면 제거
            setTimeout(() => {
                bubble.remove();
            }, duration * 1000);
        }
    }, 300); // 0.5초마다 새 거품 생성
}

function createLightRays() {
    const gameCanvas = document.getElementById('gameCanvas');
    
    // 빛줄기 개수 (8~12개 추천)
    const numRays = 20;
    
    // 중앙에서 퍼지는 각도 범위 (-30도 ~ 30도)
    const angleRange = 90; // 전체 범위
    const angleStart = -50; // 시작 각도
    
    for (let i = 0; i < numRays; i++) {
        const ray = document.createElement('div');
        ray.className = 'light-ray';
        
        // 균등하게 분산된 각도 계산
        const angle = angleStart + (angleRange / (numRays - 1)) * i;
        ray.style.setProperty('--ray-angle', angle + 'deg');
        
        // 랜덤한 애니메이션 딜레이로 자연스러움 추가
        ray.style.animationDelay = (Math.random() * 3) + 's';
        
        // 랜덤 너비 변화
        const width = 15 + Math.random() * 20;
        ray.style.width = width + 'px';
        
        gameCanvas.appendChild(ray);
    }
}

function createFishShadows() {
    const gameCanvas = document.getElementById('gameCanvas');
    
    setInterval(() => {
        if (!isGamePaused && currentStage <= 8) {
            const fish = document.createElement('div');
            fish.className = 'fish-shadow';
            
            // 랜덤한 크기
            const scale = 0.5 + Math.random() * 0.8;
            fish.style.transform = `scale(${scale})`;
            
            // 랜덤한 높이
            fish.style.top = (Math.random() * 100 + 50) + '%';
            
            // 랜덤한 속도
            const duration = 10 + Math.random() * 10;
            fish.style.animationDuration = duration + 's';
            
            gameCanvas.appendChild(fish);
            
            setTimeout(() => {
                fish.remove();
            }, duration * 1000);
        }
    }, 900); // 1초마다 물고기 그림자
}

function spawnItem() {
    if (isGamePaused || currentStage > 8) return;
    const itemData = items[currentStage - 1];
    
    // div 생성
    const itemEl = document.createElement('div');
    itemEl.className = 'item';
    itemEl.style.top = Math.random() * 60 + 20 + '%';

    // img 생성
    const imgEl = document.createElement('img');
    imgEl.src = itemData.image;
    imgEl.alt = itemData.type;
    
    // div에 img 추가
    itemEl.appendChild(imgEl);

    // 캔버스에 div 추가
    document.getElementById('gameCanvas').appendChild(itemEl);
    currentItem = itemData;

    setTimeout(() => {
        isGamePaused = true;
        itemEl.style.animationPlayState = 'paused';
        // 팝업에 아이템 이미지 설정
        document.getElementById('questionItemImage').src = itemData.questionImage;
        document.getElementById('blurOverlay').classList.add('show');
        document.getElementById('questionPopup').classList.add('show');
    }, 1500);
}

// 하트 효과 함수
function showHeartEffect() {
    const turtle = document.getElementById('playerTurtle');
    const turtleRect = turtle.getBoundingClientRect();
    const centerX = turtleRect.left + turtleRect.width / 2;
    const centerY = turtleRect.top + turtleRect.height / 2;
    
    // 각도별로 퍼지는 하트
    const angles = [0, 120, 240];  // 3방향
    
    angles.forEach((angle, i) => {
        const heart = document.createElement('img');
        heart.src = './images/mini/mini_turtle_heart.png';
        heart.className = 'heart-effect';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        
        // 각도 설정
        heart.style.setProperty('--angle', angle + 'deg');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    });
}

// 빈 하트 효과 함수
function showEmptyHeartEffect() {
    const turtle = document.getElementById('playerTurtle');
    const turtleRect = turtle.getBoundingClientRect();
    const centerX = turtleRect.left + turtleRect.width / 2;
    const centerY = turtleRect.top + turtleRect.height / 2;
    
    // 각도별로 퍼지는 하트
    const angles = [0, 120, 240];  // 3방향
    
    angles.forEach((angle, i) => {
        const heart = document.createElement('img');
        heart.src = './images/mini/mini_turtle_cry.png';
        heart.className = 'empty-heart-effect';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        
        // 각도 설정
        heart.style.setProperty('--angle', angle + 'deg');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    });
}

function makeChoice(shouldEat) {
    isGamePaused = false;

    document.getElementById('blurOverlay').classList.remove('show');
    document.getElementById('questionPopup').classList.remove('show');
    
    const isCorrect = (shouldEat && currentItem.isGood) || 
                    (!shouldEat && !currentItem.isGood);
    
    if (isCorrect) {
        showResult("정답이에요! 👍", true);
        document.getElementById('playerTurtle').src = turtleImages.smile;
        showHeartEffect();
    } else {
        showResult("앗! 조심해요! 😢", false);
        document.getElementById('playerTurtle').src = turtleImages.cry;
        showEmptyHeartEffect();
        if (shouldEat && !currentItem.isGood) {
            hearts--;
            updateHearts();
        }
    }

    const items = document.querySelectorAll('.item');
    items.forEach(item => item.remove());

    if (hearts <= 0) {
        setTimeout(() => gameOver(), 2000);
    } else if (currentStage >= 8) {
        setTimeout(() => gameWin(), 2000);
    } else {
        currentStage++;
        updateStage();
        setTimeout(() => {
            document.getElementById('playerTurtle').src = turtleImages.default;
            spawnItem();
        }, 2500);
    }
}

function showResult(message, isCorrect) {
    const resultMsg = document.getElementById('resultMsg');
    resultMsg.textContent = message;
    resultMsg.style.webkitTextFillColor = isCorrect ? 
        'rgba(76, 175, 79, 1)' : 'rgba(244, 67, 54, 1)';
    resultMsg.classList.add('show');
    setTimeout(() => resultMsg.classList.remove('show'), 2000);
}

function updateHearts() {
    let heartsHTML = '';
    
    // 가득 찬 하트
    for (let i = 0; i < hearts; i++) {
        heartsHTML += '<img src="./images/mini/full_heart.png" alt="하트">';
    }
    
    // 빈 하트
    for (let i = 0; i < 3 - hearts; i++) {
        heartsHTML += '<img src="./images/mini/empty_heart.png" alt="빈 하트">';
    }
    
    document.getElementById('hearts').innerHTML = heartsHTML;
}
function updateStage() {
    document.getElementById('stageNum').textContent = currentStage;
}

function gameOver() {
    showScreen('endingScreen');
    document.getElementById('endingTitle').textContent = "아쉬워요... 😢";
    document.getElementById('endingTurtle').src = turtleImages.cry;
    document.getElementById('endingText').textContent = 
        "조금만 더 조심했다면 엄마를 만날 수 있었을 텐데... 다시 도전해볼까요?";
}

function gameWin() {
    showScreen('endingScreen');
    const finalHearts = hearts;
    let title, text;
    
    if (finalHearts === 3) {
        title = "완벽해요! 🏆";
        text = "와! 하나도 다치지 않고 엄마를 만났어요! 정말 똑똑한 거북이네요!";
    } else if (finalHearts === 2) {
        title = "잘했어요! 🌟";
        text = "조금 다쳤지만 엄마를 만났어요! 앞으로 더 조심하면 돼요!";
    } else {
        title = "성공했어요! 💚";
        text = "힘들었지만 엄마를 만났어요! 정말 용감한 거북이예요!";
    }
    
    document.getElementById('endingTitle').textContent = title;
    document.getElementById('endingTitle').textContent = title;
    const endingTurtleImg = document.getElementById('endingTurtle');
    endingTurtleImg.src = turtleImages.happy;
    document.getElementById('endingText').textContent = text;
}

function showQR() {
    showScreen('qrScreen');
}

function restartGame() {
    currentStory = 0;
    currentStage = 1;
    hearts = 3;
    isGamePaused = false;
    startStory();
}

function goToMain() {
    showScreen('mainScreen');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}