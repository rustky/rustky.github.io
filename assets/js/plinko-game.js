class PlinkoGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.names = [];
        this.balls = [];
        this.pegs = [];
        this.winner = null;
        this.isDropping = false;
        
        this.config = {
            gravity: 0.3,
            bounceDamping: 0.7,
            pegRadius: 6,
            ballRadius: 14,
            pegRows: 10,
            pegCols: 11,
            pegSpacing: 50
        };
        
        this.initialize();
    }
    
    initialize() {
        this.generatePegs();
        this.bindEvents();
        this.gameLoop();
    }
    
    generatePegs() {
        const { pegRows, pegCols, pegSpacing } = this.config;
        const boardWidth = this.canvas.width;
        const boardHeight = this.canvas.height;
        const totalHeightUsed = (pegRows - 1) * pegSpacing + 80;
        const offsetY = (boardHeight - totalHeightUsed) / 2 + 40;
        const offsetX = (boardWidth - (pegCols - 1) * pegSpacing) / 2;
        
        for (let row = 0; row < pegRows; row++) {
            const colsInRow = pegCols - row;
            const rowOffset = offsetX + (row * pegSpacing) / 2;
            
            for (let col = 0; col < colsInRow; col++) {
                this.pegs.push({
                    x: rowOffset + col * pegSpacing,
                    y: offsetY + row * pegSpacing,
                    radius: this.config.pegRadius
                });
            }
        }
    }
    
    constrainBall(ball) {
        const margin = ball.radius + 2;
        
        if (ball.x < margin) {
            ball.x = margin;
            ball.vx = Math.abs(ball.vx) * 0.5;
        } else if (ball.x > this.canvas.width - margin) {
            ball.x = this.canvas.width - margin;
            ball.vx = -Math.abs(ball.vx) * 0.5;
        }
    }
    
    addName(name) {
        const trimmed = name.trim();
        if (!trimmed) {
            return { success: false, message: 'Name cannot be empty' };
        }
        if (this.names.includes(trimmed)) {
            return { success: false, message: 'Name already exists' };
        }
        this.names.push(trimmed);
        return { success: true };
    }
    
    removeName(index) {
        this.names.splice(index, 1);
    }
    
    dropBalls() {
        if (this.names.length === 0 || this.isDropping) return;
        
        this.isDropping = true;
        this.winner = null;
        this.balls = [];
        
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
        
        this.names.forEach((name, index) => {
            this.balls.push({
                id: `ball-${index}`,
                name: name,
                x: this.canvas.width / 2 + (Math.random() - 0.5) * 40,
                y: 30,
                vx: (Math.random() - 0.5) * 2,
                vy: 0,
                radius: this.config.ballRadius,
                color: colors[index % colors.length],
                isWinner: false,
                isActive: true
            });
        });
    }
    
    reset() {
        this.balls = [];
        this.winner = null;
        this.isDropping = false;
    }
    
    updatePhysics() {
        this.balls.forEach(ball => {
            if (!ball.isActive) return;
            
            ball.vy += this.config.gravity;
            ball.vx += (Math.random() - 0.5) * 0.1;
            
            ball.x += ball.vx;
            ball.y += ball.vy;
            
            this.constrainBall(ball);
            
            this.pegs.forEach(peg => {
                this.checkPegCollision(ball, peg);
            });
            
            if (ball.y >= this.canvas.height - ball.radius) {
                if (!this.winner) {
                    this.winner = ball.name;
                    ball.isWinner = true;
                }
                ball.isActive = false;
            }
            
            if (ball.y > this.canvas.height + 50) {
                ball.isActive = false;
            }
        });
    }
    
    checkPegCollision(ball, peg) {
        const dx = ball.x - peg.x;
        const dy = ball.y - peg.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = ball.radius + peg.radius;
        
        if (distance < minDistance) {
            const nx = dx / distance;
            const ny = dy / distance;
            const dotProduct = ball.vx * nx + ball.vy * ny;
            
            ball.vx = (ball.vx - 2 * dotProduct * nx) * this.config.bounceDamping;
            ball.vy = (ball.vy - 2 * dotProduct * ny) * this.config.bounceDamping;
            
            const overlap = minDistance - distance;
            ball.x += nx * overlap;
            ball.y += ny * overlap;
        }
    }
    
    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#666';
        this.pegs.forEach(peg => {
            this.ctx.beginPath();
            this.ctx.arc(peg.x, peg.y, peg.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        this.balls.forEach(ball => {
            if (!ball.isActive && !ball.isWinner) return;
            
            this.ctx.beginPath();
            this.ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = ball.color;
            this.ctx.fill();
            
            this.ctx.fillStyle = '#fff';
            this.ctx.font = '10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(ball.name, ball.x, ball.y + 3);
        });
        
        if (this.winner) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, this.canvas.height / 2 - 30, this.canvas.width, 60);
            
            this.ctx.fillStyle = '#f1c40f';
            this.ctx.font = 'bold 24px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`Winner: ${this.winner}!`, this.canvas.width / 2, this.canvas.height / 2 + 8);
        }
    }
    
    gameLoop() {
        this.updatePhysics();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    bindEvents() {}
}

class PlinkoUI {
    constructor() {
        this.game = new PlinkoGame('plinko-canvas');
        this.nameInput = document.getElementById('name-input');
        this.addNameBtn = document.getElementById('add-name-btn');
        this.dropBtn = document.getElementById('drop-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.nameList = document.getElementById('name-list');
        this.errorMessage = document.getElementById('error-message');
        
        this.bindEvents();
    }
    
    bindEvents() {
        this.addNameBtn.addEventListener('click', () => this.addName());
        this.nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addName();
        });
        
        this.dropBtn.addEventListener('click', () => {
            this.game.dropBalls();
            this.updateUI();
        });
        
        this.resetBtn.addEventListener('click', () => {
            this.game.reset();
            this.updateUI();
        });
    }
    
    addName() {
        const name = this.nameInput.value;
        const result = this.game.addName(name);
        
        if (result.success) {
            this.nameInput.value = '';
            this.errorMessage.textContent = '';
            this.updateNameList();
            this.updateUI();
        } else {
            this.errorMessage.textContent = result.message;
        }
    }
    
    removeName(index) {
        this.game.removeName(index);
        this.updateNameList();
        this.updateUI();
    }
    
    updateNameList() {
        const names = this.game.names;
        
        if (names.length === 0) {
            this.nameList.innerHTML = '<li class="empty-message">No names added yet. Add some names above!</li>';
            return;
        }
        
        this.nameList.innerHTML = names.map((name, index) => `
            <li class="plinko-name-item">
                <span class="name">${this.escapeHtml(name)}</span>
                <button class="btn-remove" data-index="${index}" title="Remove">x</button>
            </li>
        `).join('');
        
        this.nameList.querySelectorAll('.btn-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeName(index);
            });
        });
    }
    
    updateUI() {
        const hasNames = this.game.names.length > 0;
        const isDropping = this.game.isDropping;
        
        this.dropBtn.disabled = !hasNames || isDropping;
        this.dropBtn.textContent = isDropping ? 'Dropping...' : 'Drop Balls';
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.plinkoUI = new PlinkoUI();
});
