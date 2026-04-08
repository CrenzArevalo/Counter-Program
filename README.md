# 02 - Counter Program 🔢

A professional, responsive counter application built with vanilla JavaScript. This project focuses on **State Management** and **Event Delegation**, ensuring that the UI and the underlying data remain synchronized.

## 🛠️ Technical Highlights

- **State Guardrails:** Implemented conditional logic to enforce a non-negative integer constraint ($x \ge 0$). This prevents the application from entering an invalid state.
- **Event Delegation:** Utilized a single `forEach` loop and `event.currentTarget` to handle multiple button interactions efficiently, reducing code redundancy.
- **Dynamic UI Updates:** Leveraged JavaScript to manipulate CSS styles in real-time, providing immediate visual feedback (color shifts) based on the counter's value.
- **Semantic HTML:** Wrapped core content in the `<main>` tag for improved accessibility (A11y) and SEO.

## 📂 Project Structure

- `index.html`: Semantic structure using HTML5.
- `style.css`: Modern UI layout using **CSS Grid** and **Flexbox**.
- `app.js`: Functional programming logic for state transitions.

## 📝 How it Works (The Logic Gate)

The core logic uses a "switch-case" style approach using `if/else` statements to check the `classList` of the clicked element:

1. **Increase:** Increments the `count` variable.
2. **Decrease:** Checks if `count > 0` (The Guardrail) before decrementing.
3. **Reset:** Forces the state back to `0`.

---

## 🏆 30 JavaScript Projects Challenge
> **Current Status:** 02 / 30 Completed  
> **Goal:** Master the DOM, State Management, and Cloud-ready logic.

- [x] **Project 1: Color Flipper** - Hexadecimal generation.
- [x] **Project 2: Counter** - State Management & Guardrails. (Current)
- [ ] **Project 3: Review Carousel** - Objects and Data Arrays. (Next)

**Author:** Crenz Arevalo  
*Aspiring Front-End Developer*