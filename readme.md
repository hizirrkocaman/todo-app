# Todo App

A clean and functional **Todo application** built with **Vanilla JavaScript**.  
This project focuses on **state-driven UI**, **CRUD operations**, and **user interaction logic** without using any frameworks.

## Demo

- Live Demo: _(add your GitHub Pages link here)_
- Screenshot: _(optional)_

## Features

- Add new todos with optional due date
- Edit existing todos (Save / Cancel support)
- Delete todos
- Mark todos as completed
- Filter todos:
  - All
  - Active
  - Completed
- Active / Completed todo counters
- Keyboard support:
  - **Enter** to add or save
  - **Escape** to cancel edit
- Persistent data using `localStorage`
- State-based UI rendering (no direct DOM mutations)

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)

## Project Structure

- **State**
  - `todos`: main data source
  - `currentFilter`: UI filter state
  - `editingId`: edit mode state
- **Rendering**
  - UI is fully re-rendered based on state changes
- **Event Handling**
  - Event delegation for dynamic elements
  - Keyboard and mouse interactions combined

## What I Learned

- Managing application state without frameworks
- Implementing full CRUD logic in JavaScript
- Conditional rendering based on UI state
- Event delegation for dynamically created elements
- Using `localStorage` for persistent data
- Designing better UX with edit modes and disabled actions
- Preparing for React’s declarative and state-driven mindset

## Possible Improvements

- Add animations for transitions
- Drag & drop todo reordering
- Dark / light theme toggle
- Sync with backend API
- Convert project to React with Tailwind CSS
