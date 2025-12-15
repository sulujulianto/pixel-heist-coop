# **App Name**: Pixel Heist Co-op

## Core Features:

- Player Movement: Allow two players to move their characters independently using WASD and ARROW KEYS. Movement must be smooth (requestAnimationFrame) with wall collision detection.
- Loot Collection: Enable players to collect loot items scattered throughout the warehouse. Items disappear when touched and update the HUD counter.
- Guard AI: Implement guards that patrol, become suspicious, chase, and search based on player visibility and proximity. Render a semi-transparent triangle in front of guards for the Vision Cone.
- Objective Completion: The level is successfully completed only if at least 3 loot items are acquired, and both characters make it to the Exit Zone (green area). The exit only unlocks after 3 loot items are collected.
- Game Over: Trigger a game over state if a player is caught by a guard. Show the Caught! modal immediately.
- Win State: If players reach the exit with enough loot, stop the timer, show the Mission Accomplished modal, and ask for a Team Name.
- Data Persistence: Save the best completion times to a GlobalLeaderboard collection and immediately refresh the display to show the top 5 fastest times. GlobalLeaderboard: Fields { teamName (string), durationSeconds (number), lootCollected (number), timestamp (date) }.
- Configurable Settings: Implement a settings object for easy adjustment of Guard Speed, Player Speed, Vision Radius, and Number of Loot Items. Fetch these values on app load to configure the game. GameConfig: Fields { guardSpeed (number), playerSpeed (number), visionRadius (number), totalLoot (number) }.

## Style Guidelines:

- Primary color: Deep indigo (#4B0082) - Backgrounds for containers. Use CSS Variables.
- Background color: Dark slate gray (#2F4F4F) - Main page background and floor color. Use CSS Variables.
- Accent color: Electric violet (#8F00FF) - Buttons, highlights, and key interactive elements. Use CSS Variables.
- Text color: White (#FFFFFF) - For readability. Use CSS Variables.
- Danger color: #FF4C4C - For Guard vision cones and alerts. Use CSS Variables.
- Body and headline font: 'Space Grotesk', sans-serif. Import and use from Google Fonts for all text.
- Use simple pixel art icons for loot, guards, and other in-game elements.
- Use Flexbox/Grid to center the Game Canvas. The game is top-down and fits within the window without scrollbars. Status bars for items collected and timer at top. Large game over or success screen.
- HUD: A sleek bar at the top displaying Loot: X/5 and Time: 00:00.
- Modals: Use overlay modals with rounded corners, subtle drop shadows, and glass-morphism effects for the Start Screen, Game Over, and Victory/Input Team Name screens.
- Subtle animations for guard movements, loot collection, and UI transitions. Ensure all animations (guard movement, UI hover states) are smooth.