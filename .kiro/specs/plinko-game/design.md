# Technical Design Document: Plinko Game Feature

## Overview

This document describes the technical design for adding a Plinko game tab to the existing GitHub Pages portfolio website. The feature will allow users to enter names into a list and watch them "drop" as Plinko balls through a peg-filled board.

## Architecture

```mermaid
graph TB
    subgraph "Client-Side Components"
        UI[User Interface Layer]
        GM[Game Manager]
        PC[Physics Controller]
        RC[Renderer]
    end
    
    subgraph "Data Flow"
        NameInput[Name Input Form]
        NameList[Name List Storage]
        DropTrigger[Drop Button]
    end
    
    UI --> GM
    GM --> PC
    GM --> RC
    NameInput --> NameList
    DropTrigger --> GM
    NameList --> GM
```

### Architecture Description

The Plinko game runs entirely client-side using vanilla JavaScript with HTML5 Canvas for rendering. The architecture follows a layered approach:

- **User Interface Layer**: Handles DOM interactions, form submissions, and user input
- **Game Manager**: Orchestrates game state and coordinates between components
- **Physics Controller**: Manages ball movement, gravity, and collision detection
- **Renderer**: Draws all game elements to the canvas

## Components and Interfaces

| Component | Responsibility | Interface |
|-----------|----------------|-----------|
| Game Manager | Orchestrates game state, handles name-to-ball mapping | createBalls(), startDrop(), reset() |
| Physics Controller | Manages ball movement, peg collisions, gravity simulation | update(dt), checkCollision(ball, peg) |
| Renderer | Draws the game board, balls, pegs, and winner display | draw(), renderBall(ball), renderPeg(peg) |
| Name List Storage | Stores names and associates them with ball instances | addName(name), removeName(index), getNames() |

### User Interface Elements

- Name input field with validation
- "Add Name" button
- Name list display with remove buttons
- "Drop Balls" button
- "Reset" button
- Canvas element for game rendering
- Winner display area

## Data Models

```
Ball {
    id: string
    name: string
    x: number
    y: number
    velocityX: number
    velocityY: number
    radius: number
    color: string
    isWinner: boolean
    isActive: boolean
}

Peg {
    x: number
    y: number
    radius: number
}

GameState {
    names: string[]
    balls: Ball[]
    pegs: Peg[]
    isDropping: boolean
    winner: string | null
    config: GameConfig
}

GameConfig {
    gravity: number
    bounceDamping: number
    pegRadius: number
    ballRadius: number
    pegRows: number
    pegCols: number
    pegSpacing: number
}
```

### Data Flow

1. User enters name → Name List Storage
2. User clicks "Drop" → Game Manager creates Ball objects from names
3. Game Loop → Physics Controller updates ball positions
4. Renderer → Canvas redraws all elements each frame

## Error Handling

| Scenario | Handling |
|----------|----------|
| Empty name input | Show validation error, prevent adding |
| Zero names added | Disable drop button, show prompt |
| Canvas not supported | Display fallback message |
| Physics calculation error | Graceful degradation, retry frame |

## Testing Strategy

### Unit Tests
- Physics calculations (gravity, reflection) - **Validates: Requirements 4.1, 4.2, 4.3**
- Collision detection accuracy - **Validates: Requirements 4.2, 4.3**
- Name list operations (add, remove, clear) - **Validates: Requirements 1.1, 1.2, 1.3**

### Integration Tests
- Name-to-ball mapping - **Validates: Requirements 3.1, 3.2**
- Win condition detection - **Validates: Requirements 5.1, 5.2, 5.3**
- Animation smoothness - **Validates: Requirements 3.3, 4.1, 4.2**

### Visual Tests
- Peg pattern rendering - **Validates: Requirement 6.1**
- Ball movement visualization - **Validates: Requirements 6.2, 6.3**
- Winner display timing - **Validates: Requirements 5.3, 6.3**