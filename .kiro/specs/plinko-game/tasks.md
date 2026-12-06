# Implementation Plan: Plinko Game Feature

## Overview

This implementation plan outlines the steps to add a fully functional Plinko game to the existing GitHub Pages portfolio website. The feature includes name management, physics-based ball dropping, and winner determination.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2", "3"] },
    { "id": 2, "tasks": ["4"] },
    { "id": 3, "tasks": ["5"] }
  ]
}
```

---

- [~] 1. Create Plinko Game JavaScript Module  
  File: `assets/js/plinko-game.js`  
  _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 5.4, 7.1, 7.2, 7.4_

- [~] 2. Add Plinko Game CSS Styles  
  File: `assets/css/styles.css`  
  _Requirements: 6.1, 6.2, 6.3, 6.4_

- [~] 3. Update Index HTML with Plinko Tab  
  File: `index.html`  
  _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 6.1, 6.4_

- [~] 4. Test the Plinko Game  
  _Requirements: All_

- [~] 5. Final Integration Test  
  _Requirements: All_

---

## Tasks

- [ ] 1. Create Plinko Game JavaScript Module  
  File: `assets/js/plinko-game.js`  
  _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 5.4, 7.1, 7.2, 7.4_

- [ ] 2. Add Plinko Game CSS Styles  
  File: `assets/css/styles.css`  
  _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 3. Update Index HTML with Plinko Tab  
  File: `index.html`  
  _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 6.1, 6.4_

- [ ] 4. Test the Plinko Game  
  _Requirements: All_

- [ ] 5. Final Integration Test  
  _Requirements: All_

---

## Detailed Implementation

### JavaScript Module (Task 1)

```javascript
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
        const offsetX = (this.canvas.width - (pegCols - 1) * pegSpacing) / 2;
        
        for (let row = 0; row < pegRows; row++) {
            const colsInRow = pegCols - row;
            const rowOffset = offsetX + (row * pegSpacing) / 2;
            
            for (let col = 0; col < colsInRow; col++) {
                this.pegs.push({
                    x: rowOffset + col * pegSpacing,
                    y: 80 + row * pegSpacing,
                    radius: this.config.pegRadius
                });
            }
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
            
            if (ball.y > this.canvas.height + 50 || 
                ball.x < -50 || 
                ball.x > this.canvas.width + 50) {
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
                <button class="btn-remove" data-index="${index}" title="Remove">×</button>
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
```

### CSS Styles (Task 2)

```css
#plinko {
    padding: 2rem;
    background-color: #f5f5f5;
    min-height: 600px;
}

.plinko-container {
    max-width: 800px;
    margin: 0 auto;
}

.plinko-title {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 1.5rem;
    color: #333;
}

.plinko-controls {
    display: flex;
    gap: 10px;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
}

.plinko-input {
    flex: 1;
    min-width: 200px;
    padding: 10px 15px;
    border: 2px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.plinko-input:focus {
    outline: none;
    border-color: #3498db;
}

.plinko-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-add { background-color: #2ecc71; color: white; }
.btn-add:hover { background-color: #27ae60; }

.btn-drop { background-color: #3498db; color: white; }
.btn-drop:hover { background-color: #2980b9; }
.btn-drop:disabled { background-color: #bdc3c7; cursor: not-allowed; }

.btn-reset { background-color: #e74c3c; color: white; }
.btn-reset:hover { background-color: #c0392b; }

.plinko-name-list {
    background: white;
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.plinko-name-list h3 {
    margin: 0 0 10px 0;
    color: #333;
}

.plinko-name-list ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.plinko-name-item {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #ecf0f1;
    padding: 5px 12px;
    border-radius: 20px;
}

.btn-remove {
    background: none;
    border: none;
    color: #e74c3c;
    cursor: pointer;
    font-size: 1.2rem;
    line-height: 1;
    padding: 0;
}

.btn-remove:hover { color: #c0392b; }

.empty-message {
    color: #7f8c8d;
    font-style: italic;
}

.plinko-canvas-container {
    background: white;
    border-radius: 8px;
    padding: 1rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

#plinko-canvas {
    display: block;
    margin: 0 auto;
    background: #2c3e50;
    border-radius: 4px;
}

.error-message {
    color: #e74c3c;
    font-size: 0.9rem;
    margin-top: 5px;
}
```

### HTML Updates (Task 3)

Add after the Projects section:
```html
<section class="plinko" id="plinko">
    <div class="plinko-container">
        <h2 class="plinko-title">Plinko Game</h2>
        
        <div class="plinko-controls">
            <input type="text" id="name-input" class="plinko-input" placeholder="Enter a name..." />
            <button id="add-name-btn" class="plinko-btn btn-add">Add Name</button>
            <button id="drop-btn" class="plinko-btn btn-drop" disabled>Drop Balls</button>
            <button id="reset-btn" class="plinko-btn btn-reset">Reset</button>
        </div>
        
        <div class="error-message" id="error-message"></div>
        
        <div class="plinko-name-list">
            <h3>Names in the Game</h3>
            <ul id="name-list">
                <li class="empty-message">No names added yet. Add some names above!</li>
            </ul>
        </div>
        
        <div class="plinko-canvas-container">
            <canvas id="plinko-canvas" width="500" height="550"></canvas>
        </div>
    </div>
</section>
```

Add to navbar:
```html
<li><a href="#plinko" class="nav-link">Plinko</a></li>
```

Add script include before app.js:
```html
<script src="assets/js/plinko-game.js"></script>
```

### Testing Checklist (Tasks 4-5)

Test the following scenarios:

**Name Management:**
- Add valid name → appears in list
- Add duplicate name → shows error
- Add empty name → shows error
- Remove name → removed from list

**Drop Trigger:**
- Click drop with names → balls appear
- Click drop without names → button disabled

**Physics:**
- N names → N balls created
- Each ball has correct name
- Balls accelerate downward
- Balls bounce off pegs

**Winner:**
- First ball at bottom → winner displayed
- Winner banner visible

**Reset:**
- Reset clears balls and winner
- Names remain intact after reset
- Drop button re-enabled after reset

**Integration:**
- Open index.html in browser
- Navigate to Plinko section
- Add multiple names
- Click "Drop Balls"
- Verify balls drop and bounce correctly
- Verify winner is displayed
- Test reset functionality
- Verify mobile responsiveness

---

## Notes

- The game uses HTML5 Canvas for rendering, which is performant and well-supported
- Physics simulation uses simple velocity-based movement with elastic collision
- No external dependencies required beyond vanilla JavaScript
- Color scheme matches the existing portfolio website theme