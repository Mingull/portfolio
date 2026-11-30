# Architecture

## Overview

The project is a monorepo containing both the portfolio website frontend and the API backend.

Main responsibilities:

1. Portfolio Website - handles the presentation of the portfolio content to users.
2. API Backend - manages content and data for the portfolio website.
3. Shared Packages - provide reusable components and configurations for both the portfolio website and the API backend.
4. Database - stores and manages persistent data for the API backend.

## Data Management

- Portfolio content such as projects and blog posts data are managed separately.
- API backend handles the management and retrieval of this data.

## Architectural Principles

- Modular and loosely coupled components.
- Clear separation between timeline data and watch progress.
- Reusable UI components.
- Minimal unnecessary abstractions.
- Keep the application client-side.
- Maintainable and type-safe implementations.
