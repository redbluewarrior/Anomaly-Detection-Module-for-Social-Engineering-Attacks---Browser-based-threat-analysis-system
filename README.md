# Anomaly Detection Module for Social Engineering Attacks

Browser-based threat analysis system for detecting phishing, malicious extensions, and anomalous user activity using machine learning.

## 📋 Overview

This project was developed as a graduation thesis (VKR) at RTU MIREA (IPTIP). The system analyzes HTTP headers, browser extensions, and user behavior patterns to identify social engineering attacks in real-time.

**Key achievement:** 92% prediction accuracy using XGBoost, reducing expected annual security losses by 500,000 RUB (50% decrease).

## 🎯 Features

- **Threat detection** — Identifies phishing attempts, malicious extensions, and suspicious behavior
- **XGBoost classifier** — ML model for anomaly prediction (92% accuracy)
- **Weekly trends visualization** — Interactive charts showing threat dynamics over time
- **Browser extension analysis** — Detects dangerous extensions like `spoofThis`, malicious ad blockers
- **HTTP header inspection** — Analyzes request headers for signs of compromise

## 🛠 Tech Stack

| Layer | Technologies |
|-------|---------------|
| Frontend | React, TypeScript, TailwindCSS, HeroUI |
| Build Tools | Vite, Babel, PostCSS |
| Visualization | Recharts |
| ML Model | XGBoost (Python) |
| Styling | Tailwind CSS |

## 🏗 Architecture
