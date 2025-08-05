# 🛢️ Brent Oil Price Change Point Detection (1987–2022)

This project applies **Bayesian change point detection** using PyMC3 to identify **structural breaks** in the volatility of Brent crude oil log returns. It aligns these break points with **major geopolitical and economic events** to investigate how global disruptions influence oil markets.

---

## 📌 Project Objective

Detect structural changes in oil price behavior using **Bayesian probabilistic modeling**, and map them to historical market-disrupting events. The project demonstrates how **probabilistic programming**, time series analysis, and domain expertise can be combined to generate interpretable insights for energy economics.

---

## 📁 Project Structure

brent-oil-change-point/  
├── data/  
│ ├── brent_prices.csv  
│ └── events.csv  
├── notebooks/  
│ ├── 1.0_analysis.ipynb # Exploratory analysis and log return transformation  
│ └── 2.0_pymc3_model.ipynb # PyMC3 change point detection code  
├── src/  
├── my-dashboard/
├── requirements.txt  
├── README.md  
└── .gitignore  


---

## 🧪 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com:ermijeremy/brent-oil-change-point-detection.git


pip install -r requirements.txt