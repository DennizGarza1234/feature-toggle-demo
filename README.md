# Feature Toggle Demo

## Overview

This project demonstrates conditional rendering in React using props. 

The FeatureToggle component accepts two props:
- isEnabled (boolean)
- featureName (string)

Based on the value of isEnabled, the component either:
- Displays the feature name
- Displays a message indicating the feature is disabled

This assignment focuses on conditional rendering without using state management.

---

## How to Run the Project

1. Install dependencies:

npm install

2. Start the development server:

npm run dev

3. Open the local development URL shown in the terminal (usually http://localhost:5173)

---

## Test Cases

### Normal Cases
1. Feature enabled (Dark Mode)
2. Feature disabled (Notifications)
3. Another enabled feature (Search Bar)

### Edge Cases
1. Empty feature name
2. Very long feature name
3. Non-boolean value passed to isEnabled

All test cases render successfully without crashing.

---

## Youtube
https://www.youtube.com/watch?v=jEBkg_INsMw