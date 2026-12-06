# Requirements Document

## Introduction

This document specifies the requirements for the Plinko Game feature to be added to the existing GitHub Pages portfolio website. The Plinko game allows users to enter names into a list and watch them "drop" as balls through a peg-filled board, with the first ball to reach the bottom being declared the winner.

## Glossary

| Term | Definition |
|------|------------|
| Ball | A circular object that drops through the board, carrying a user's name |
| Peg | A stationary circular obstacle that balls bounce off |
| Board | The canvas area containing the peg grid where balls drop |
| Winner | The first ball to reach the bottom of the board |
| Name List | The collection of user-entered names awaiting to become balls |

## Requirements

### Requirement 1: Name List Management

**User Story:** As a user, I want to add and manage a list of names so that I can choose who participates in the Plinko game.

THE system SHALL allow users to add names to a list for the Plinko game.

#### Acceptance Criteria

1.1 WHEN the user enters text in the name input field and clicks "Add Name", THEN the system SHALL add the name to the name list and display it in the list view.

1.2 WHEN the user clicks the remove button next to a name in the list, THEN the system SHALL remove that name from the list.

1.3 WHEN the user enters an empty name or only whitespace, THEN the system SHALL show a validation error and NOT add it to the list.

### Requirement 2: Ball Drop Trigger

**User Story:** As a user, I want to trigger the ball drop so that I can watch the Plinko game begin.

THE system SHALL trigger the Plinko ball drop process when the user activates the drop control.

#### Acceptance Criteria

2.1 WHEN the user clicks the "Drop Balls" button AND the name list contains at least one name, THEN the system SHALL create one ball for each name and begin the drop animation.

2.2 WHEN the user clicks the "Drop Balls" button AND the name list is empty, THEN the system SHALL disable the button and display a prompt to add names first.

2.3 WHEN balls are currently dropping, THEN the system SHALL disable the "Drop Balls" button to prevent duplicate triggers.

### Requirement 3: Multiple Ball Drops

**User Story:** As a user, I want multiple balls to drop at once so that multiple participants can compete simultaneously.

THE system SHALL drop multiple balls simultaneously when the drop is triggered.

#### Acceptance Criteria

3.1 WHEN the drop is triggered with N names in the list, THEN the system SHALL create exactly N balls, one for each name.

3.2 WHEN balls are created, THEN each ball SHALL start at the top of the board with the corresponding name assigned to it.

3.3 WHEN balls are dropping, THEN all balls SHALL fall simultaneously through the board.

### Requirement 4: Physics Simulation

**User Story:** As a user, I want the balls to bounce realistically off pegs so that the game feels engaging and unpredictable.

THE system SHALL simulate realistic ball movement through the peg-filled board.

#### Acceptance Criteria

4.1 WHEN a ball is dropping, THEN it SHALL accelerate downward due to gravity.

4.2 WHEN a ball collides with a peg, THEN it SHALL bounce off in a reflected direction with reduced velocity.

4.3 WHEN a ball collides with a peg, THEN the system SHALL prevent the ball from passing through the peg.

4.4 WHEN a ball moves outside the board boundaries, THEN it SHALL be removed from the simulation.

### Requirement 5: Winner Determination

**User Story:** As a user, I want to see who won the Plinko game so that I can celebrate the winner.

THE system SHALL identify and display the first ball to reach the bottom of the board.

#### Acceptance Criteria

5.1 WHEN a ball reaches the bottom edge of the board, THEN the system SHALL check if a winner has already been declared.

5.2 WHEN no winner has been declared AND a ball reaches the bottom, THEN the system SHALL declare that ball's associated name as the winner.

5.3 WHEN a winner is declared, THEN the system SHALL display the winner's name prominently on the screen.

5.4 AFTER a winner is declared, THEN the system SHALL continue the simulation for remaining balls but NOT change the winner.

### Requirement 6: Visual Presentation

**User Story:** As a user, I want an elegant and visually appealing game so that it enhances my portfolio website experience.

THE system SHALL render the Plinko game with an elegant, simple theme.

#### Acceptance Criteria

6.1 WHEN the Plinko tab is displayed, THEN the system SHALL show a canvas rendering the peg grid in a pyramid pattern.

6.2 WHEN balls are dropping, THEN each ball SHALL be rendered as a visible circle with its associated name displayed.

6.3 WHEN the winner is determined, THEN the winner's name SHALL be displayed with visual emphasis (color, size, or animation).

6.4 THE Plinko game SHALL integrate visually with the existing portfolio website theme.

### Requirement 7: Reset Functionality

**User Story:** As a user, I want to reset the game so that I can start a new round without reloading the page.

THE system SHALL allow users to reset the Plinko game to its initial state.

#### Acceptance Criteria

7.1 WHEN the user clicks the "Reset" button, THEN the system SHALL clear all active balls from the board.

7.2 WHEN the game is reset, THEN the winner designation SHALL be cleared.

7.3 WHEN the game is reset, THEN the name list SHALL remain unchanged.

7.4 AFTER reset, THEN the "Drop Balls" button SHALL be re-enabled if names exist in the list.