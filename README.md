# Wind Energy Forecasting & Smart Grid Integration Dashboard

An end-to-end full-stack web application that leverages Deep Learning to provide highly accurate, localized 1-week wind speed forecasts and models wind turbine power generation. The system is designed to simulate smart grid load scheduling, helping grid operators predict generation spikes and drops to optimize energy distribution and reduce reliance on non-renewable backup power.

## Project Structure

* **/frontend**: React.js (Vite) dashboard interface built with responsive charts and interactive geographic maps.
* **/backend**: FastAPI (Python) asynchronous REST API handling dynamic open-meteo weather scraping, model inference, and metric calculations.
* **/ml-pipeline**: Core Machine Learning pipeline containing the training notebooks, MinMaxScaler artifacts (`.pkl`), and the trained LSTM model weight graph (`.h5`).

---

## Tech Stack Overview

### 🧠 Machine Learning & Data Science
* **Python**: Core execution language for data wrangling and model inference.
* **TensorFlow / Keras**: Used to construct the multi-layer **LSTM (Long Short-Term Memory)** sequential network optimized for temporal weather dependencies.
* **Scikit-Learn**: Normalization routines utilizing `MinMaxScaler` to process multivariable features.
* **Joblib / Pickle**: Serialization tools for seamlessly porting trained scalers into production.

### ⚙️ Backend API Layer
* **FastAPI**: High-performance, low-latency Python framework for handling geospatial data requests.
* **Uvicorn**: Asynchronous Server Gateway Interface (ASGI) web server.
* **Open-Meteo API**: Third-party endpoint for fetching dynamic, live historical and forecast weather variables.
* **NumPy & Pandas**: Array manipulation and dataframe vectorization for instantaneous math processing.

### 💻 Frontend Interface
* **React.js (Vite)**: Modular component rendering engine.
* **Axios**: Continuous, promise-based asynchronous connection to backend APIs.
* **Recharts**: Interactive canvas for rendering smooth time-series curves.
* **React-Leaflet / Leaflet.js**: Seamless map wrapper enabling interactive click-to-coordinate tracking.

---

## How to Run the Colab File

The underlying deep learning model was trained across a diverse 5-location regional dataset to minimize local climate bias. Click the link below to run the training pipeline, inspect the evaluation graphs ($R^2$ Score, MAE), and export model weights directly:

👉 [Open Notebook in Google Colab](YOUR_COLAB_SHARE_LINK_HERE)

---

## How to Run the Local Project

### Prerequisites
* Python 3.10+ installed
* Node.js (v18+) installed
* Virtual environment tool (`venv`)

### 1. Clone the repository
```bash
git clone [https://github.com/YOUR_USERNAME/wind-forecaster.git](https://github.com/YOUR_USERNAME/wind-forecaster.git)
cd wind-forecaster

### 2. Setup the Backend
Navigate to the backend directory:

Bash
cd backend
Create and activate a virtual environment:

Bash
python -m venv venv
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On Mac/Linux:
source venv/bin/activate
Install the required Python libraries:

Bash
pip install -r requirements.txt
Verify that lstm_wind_model.h5, scaler_X.pkl, and scaler_y.pkl are placed inside the /backend directory.

Start the FastAPI development server:

Bash
uvicorn main:app --reload
### 3. Setup the Frontend
Open a new terminal window and navigate to the frontend directory:

Bash
cd frontend
Install the node packages:

Bash
npm install
Boot up the Vite dev server:

Bash
npm run dev
Open your browser and navigate to the local link provided in the terminal console (typically http://localhost:5173).
