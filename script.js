// Variables globales
let canvas;
let houseState = 'normal'; // 'normal' o 'alarm'
let recognizer;
let isListening = false;

// Colores para diferentes estados
const colors = {
    normal: {
        house: '#8B4513',
        roof: '#DC143C',
        door: '#654321',
        window: '#87CEEB',
        chimney: '#696969'
    },
    alarm: {
        house: '#FF4500',
        roof: '#FF0000',
        door: '#8B0000',
        window: '#FFD700',
        chimney: '#FF6347'
    }
};

// Función de configuración de p5.js
function setup() {
    canvas = createCanvas(400, 400);
    canvas.parent('canvas-container');
    background(135, 206, 235); // Color cielo azul
}

// Función de dibujo principal
function draw() {
    // Dibujar cielo
    drawSky();
    
    // Dibujar suelo
    drawGround();
    
    // Dibujar casa
    drawHouse();
    
    // Dibujar elementos adicionales
    drawClouds();
    drawSun();
    
    // Si está en estado de alarma, dibujar efectos especiales
    if (houseState === 'alarm') {
        drawAlarmEffects();
    }
}

function drawSky() {
    // Gradiente de cielo
    for (let i = 0; i <= height; i++) {
        let inter = map(i, 0, height, 0, 1);
        let c = lerpColor(color(135, 206, 235), color(255, 182, 193), inter);
        stroke(c);
        line(0, i, width, i);
    }
}

function drawGround() {
    // Suelo verde
    fill(34, 139, 34);
    noStroke();
    rect(0, height - 50, width, 50);
    
    // Hierba decorativa
    stroke(0, 100, 0);
    strokeWeight(2);
    for (let i = 0; i < width; i += 10) {
        line(i, height - 50, i + random(-5, 5), height - 60);
    }
}

function drawHouse() {
    let currentColors = colors[houseState];
    
    // Base de la casa
    fill(currentColors.house);
    stroke(0);
    strokeWeight(2);
    rect(150, 200, 200, 150);
    
    // Techo
    fill(currentColors.roof);
    triangle(150, 200, 250, 120, 350, 200);
    
    // Chimenea
    fill(currentColors.chimney);
    rect(280, 140, 30, 60);
    
    // Humo de la chimenea
    if (houseState === 'alarm') {
        drawSmoke(295, 140, '#FF0000');
    } else {
        drawSmoke(295, 140, '#FFFFFF');
    }
    
    // Puerta
    fill(currentColors.door);
    rect(220, 280, 40, 70);
    
    // Ventana izquierda
    fill(currentColors.window);
    rect(170, 230, 30, 30);
    
    // Ventana derecha
    rect(300, 230, 30, 30);
    
    // Marco de ventanas
    stroke(0);
    strokeWeight(1);
    line(185, 230, 185, 260); // Vertical izquierda
    line(170, 245, 200, 245); // Horizontal izquierda
    line(315, 230, 315, 260); // Vertical derecha
    line(300, 245, 330, 245); // Horizontal derecha
    
    // Manija de la puerta
    fill(255, 215, 0);
    noStroke();
    ellipse(250, 315, 5, 5);
}

function drawSmoke(x, y, color) {
    fill(color);
    noStroke();
    ellipse(x, y, 8, 8);
    ellipse(x + 5, y - 10, 6, 6);
    ellipse(x - 3, y - 20, 4, 4);
    ellipse(x + 8, y - 30, 5, 5);
}

function drawClouds() {
    fill(255, 255, 255, 200);
    noStroke();
    
    // Nube 1
    ellipse(80, 80, 50, 30);
    ellipse(100, 80, 60, 40);
    ellipse(120, 80, 50, 30);
    
    // Nube 2
    ellipse(300, 60, 40, 25);
    ellipse(320, 60, 50, 35);
    ellipse(340, 60, 40, 25);
}

function drawSun() {
    fill(255, 255, 0);
    noStroke();
    ellipse(350, 80, 60, 60);
    
    // Rayos del sol
    stroke(255, 255, 0);
    strokeWeight(3);
    for (let i = 0; i < 8; i++) {
        let angle = (TWO_PI / 8) * i;
        let x1 = 350 + cos(angle) * 40;
        let y1 = 80 + sin(angle) * 40;
        let x2 = 350 + cos(angle) * 55;
        let y2 = 80 + sin(angle) * 55;
        line(x1, y1, x2, y2);
    }
}

function drawAlarmEffects() {
    // Efectos de parpadeo
    if (frameCount % 30 < 15) {
        fill(255, 0, 0, 50);
        noStroke();
        rect(0, 0, width, height);
    }
    
    // Partículas de alarma
    for (let i = 0; i < 10; i++) {
        fill(255, 0, 0);
        noStroke();
        ellipse(random(width), random(height), 3, 3);
    }
}

// Configuración del reconocimiento de audio
async function setupAudioRecognition() {
    try {
        recognizer = speechCommands.create('BROWSER_FFT');
        await recognizer.ensureModelLoaded();
        
        // Configurar el modelo personalizado de Teachable Machine
        const modelUrl = 'https://teachablemachine.withgoogle.com/models/RbpvxOPuJ/';
        
        // Intentar cargar el modelo personalizado
        try {
            recognizer = speechCommands.create('BROWSER_FFT', undefined, modelUrl + 'model.json');
            await recognizer.ensureModelLoaded();
            console.log('Modelo personalizado cargado exitosamente');
        } catch (error) {
            console.log('Usando modelo por defecto:', error);
            // Usar modelo por defecto si el personalizado falla
            recognizer = speechCommands.create('BROWSER_FFT');
            await recognizer.ensureModelLoaded();
        }
        
        // Configurar callbacks
        recognizer.onResult = onResult;
        
        updateStatus('Modelo cargado. Presiona "Iniciar Reconocimiento"');
        
    } catch (error) {
        console.error('Error al cargar el modelo:', error);
        updateStatus('Error al cargar el modelo de reconocimiento');
    }
}

function onResult(result) {
    console.log('Resultado:', result);
    
    if (result.scores) {
        // Buscar la clase con mayor probabilidad
        let maxScore = 0;
        let predictedClass = '';
        
        for (let className in result.scores) {
            if (result.scores[className] > maxScore) {
                maxScore = result.scores[className];
                predictedClass = className;
            }
        }
        
        console.log(`Clase detectada: ${predictedClass} (${(maxScore * 100).toFixed(1)}%)`);
        
        // Cambiar estado según la detección
        if (predictedClass.includes('clap') || predictedClass.includes('palma') || predictedClass.includes('palm')) {
            activateAlarm();
        } else if (predictedClass.includes('background') || predictedClass.includes('ruido') || predictedClass.includes('noise')) {
            deactivateAlarm();
        }
    }
}

function activateAlarm() {
    houseState = 'alarm';
    showAlert();
    updateStatus('¡ALARMA ACTIVADA! Se detectaron palmas');
}

function deactivateAlarm() {
    houseState = 'normal';
    hideAlert();
    updateStatus('Estado normal - Detectando ruido de fondo');
}

function showAlert() {
    const alert = document.getElementById('alert');
    alert.classList.remove('hidden');
}

function hideAlert() {
    const alert = document.getElementById('alert');
    alert.classList.add('hidden');
}

function updateStatus(message) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = message;
}

// Event listeners para los botones
document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    
    startBtn.addEventListener('click', async function() {
        try {
            await recognizer.listen({
                includeSpectrogram: true,
                probabilityThreshold: 0.75
            });
            
            isListening = true;
            startBtn.disabled = true;
            stopBtn.disabled = false;
            updateStatus('Escuchando... Haz palmas para activar la alarma');
            
        } catch (error) {
            console.error('Error al iniciar reconocimiento:', error);
            updateStatus('Error al iniciar el reconocimiento');
        }
    });
    
    stopBtn.addEventListener('click', function() {
        recognizer.stopListening();
        isListening = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
        updateStatus('Reconocimiento detenido');
    });
    
    // Inicializar el reconocimiento de audio
    setupAudioRecognition();
});
