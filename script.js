class Marker {
    constructor(color, inkPercentage) {
        this.color = color;
        this.inkPercentage = inkPercentage;
    }

    print(text) {
        const nonSpaceChars = text.replace(/\s/g, '').length;
        const inkNeeded = nonSpaceChars * 0.5;

        if (this.inkPercentage >= inkNeeded) {
            this.log(`✅ Друкую "${text}" ${this.color} кольором.`, 'success');
            this.inkPercentage -= inkNeeded;
            this.log(`📊 Залишилось чорнила: ${this.inkPercentage.toFixed(1)}%`, 'info');
            return true;
        } else {
            this.log(`❌ Не можу надрукувати "${text}", у ${this.color} маркера недостатньо чорнила (${this.inkPercentage.toFixed(1)}% залишилось, потрібно ${inkNeeded}%).`, 'error');
            return false;
        }
    }

    log(message, type = 'info') {
        const output = document.getElementById('output');
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.textContent = message;
        output.appendChild(messageDiv);
        output.scrollTop = output.scrollHeight;
    }
}

class RefillableMarker extends Marker {
    constructor(color, inkPercentage) {
        super(color, inkPercentage);
    }

    refill(inkAmount) {
        const oldLevel = this.inkPercentage;
        this.inkPercentage = Math.min(this.inkPercentage + inkAmount, 100);
        this.log(`🔄 Заправив ${this.color} маркер на ${inkAmount}% чорнила. Поточний рівень: ${this.inkPercentage.toFixed(1)}%`, 'success');
        return this.inkPercentage - oldLevel;
    }
}

let simpleMarker = new Marker("синій", 10);
let refillableMarker = new RefillableMarker("червоний", 5);

function updateUI() {
    document.getElementById('simple-percentage').textContent = `${simpleMarker.inkPercentage.toFixed(1)}%`;
    document.getElementById('refill-percentage').textContent = `${refillableMarker.inkPercentage.toFixed(1)}%`;
    
    document.getElementById('simple-ink').style.height = `${simpleMarker.inkPercentage}%`;
    document.getElementById('refill-ink').style.height = `${refillableMarker.inkPercentage}%`;
}

function printWithSimpleMarker() {
    const text = document.getElementById('simple-text').value.trim();
    if (!text) {
        simpleMarker.log('⚠️ Будь ласка, введіть текст для друку!', 'error');
        return;
    }
    
    simpleMarker.print(text);
    updateUI();
    document.getElementById('simple-text').value = '';
}

function printWithRefillMarker() {
    const text = document.getElementById('refill-text').value.trim();
    if (!text) {
        refillableMarker.log('⚠️ Будь ласка, введіть текст для друку!', 'error');
        return;
    }
    
    refillableMarker.print(text);
    updateUI();
    document.getElementById('refill-text').value = '';
}

function refillMarker() {
    const amount = parseInt(document.getElementById('refill-amount').value);
    if (!amount || amount <= 0) {
        refillableMarker.log('⚠️ Будь ласка, введіть коректну кількість чорнила!', 'error');
        return;
    }
    
    refillableMarker.refill(amount);
    updateUI();
    document.getElementById('refill-amount').value = '20';
}

function clearOutput() {
    document.getElementById('output').innerHTML = '';
}

function runAutoDemo() {
    clearOutput();
    
    setTimeout(() => {
        simpleMarker.log('🎯 === Демонстрація простого маркера ===', 'info');
    }, 500);
    
    setTimeout(() => {
        simpleMarker.print("Hello");
        updateUI();
    }, 1000);
    
    setTimeout(() => {
        simpleMarker.print("World!");
        updateUI();
    }, 2000);
    
    setTimeout(() => {
        simpleMarker.print("JavaScript Programming");
        updateUI();
    }, 3000);
    
    setTimeout(() => {
        refillableMarker.log('🔄 === Демонстрація заправлячого маркера ===', 'info');
    }, 4500);
    
    setTimeout(() => {
        refillableMarker.print("Hello World");
        updateUI();
    }, 5000);
    
    setTimeout(() => {
        refillableMarker.print("Test");
        updateUI();
    }, 6000);
    
    setTimeout(() => {
        refillableMarker.refill(20);
        updateUI();
    }, 7000);
    
    setTimeout(() => {
        refillableMarker.print("Test again");
        updateUI();
    }, 8000);
    
    setTimeout(() => {
        refillableMarker.print("This is a long text to test ink consumption");
        updateUI();
    }, 9000);
}

document.addEventListener('DOMContentLoaded', function() {
    updateUI();
    
    document.getElementById('simple-text').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            printWithSimpleMarker();
        }
    });
    
    document.getElementById('refill-text').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            printWithRefillMarker();
        }
    });
    
    document.getElementById('refill-amount').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            refillMarker();
        }
    });
    
    setTimeout(() => {
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
});
