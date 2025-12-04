# 🚀 Quick Start: Python Backend

## ⚡ **3-Step Setup**

### **Step 1: Open Terminal in Your Project Directory**

```bash
# Make sure you're in the project root directory
# You should see folders: backend/, components/, services/
```

### **Step 2: Navigate to Backend and Install Dependencies**

```bash
cd backend

# Create virtual environment (first time only)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install dependencies (first time only)
pip install -r requirements.txt
```

### **Step 3: Run the Backend Server**

```bash
python run.py
```

You should see:
```
======================================================================
AI-Based Smart Spoilage & Shelf-Life Prediction System
Backend API Server
======================================================================
Starting server on 0.0.0.0:5000
Debug mode: True
Database: sqlite:///spoilage_prediction.db
======================================================================

API Endpoints:
  GET  /api/health                    - Health check
  POST /api/predict/spoilage          - Predict food spoilage
  ...
======================================================================

Press Ctrl+C to stop the server

 * Running on http://127.0.0.1:5000
```

---

## ✅ **Verify Backend is Running**

### **Method 1: Check Browser**
Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "healthy",
  "timestamp": "2024-12-04T...",
  "version": "1.0.0"
}
```

### **Method 2: Check Frontend Status Badge**
Look at the top-right corner of your application. It should show:
```
✅ Backend Connected
```

---

## 🐛 **Troubleshooting**

### **Issue: "python: command not found"**

**Solution:** Try `python3` instead:
```bash
python3 -m venv venv
python3 run.py
```

### **Issue: "No module named 'flask'"**

**Solution:** Install dependencies:
```bash
pip install -r requirements.txt
# or
pip3 install -r requirements.txt
```

### **Issue: "Port 5000 already in use"**

**Solution:** Kill the process using port 5000:

**On Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**On macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### **Issue: "Permission denied" or "Access denied"**

**Solution:** 
1. Run terminal as administrator (Windows)
2. Use `sudo` (macOS/Linux):
   ```bash
   sudo python run.py
   ```

### **Issue: Backend starts but frontend shows "Backend Offline"**

**Solution:**
1. Check if backend is actually running: `curl http://localhost:5000/api/health`
2. Check for firewall blocking localhost connections
3. Try accessing `http://127.0.0.1:5000/api/health` instead
4. Restart backend and refresh browser

---

## 📦 **Required Dependencies**

The `requirements.txt` includes:
- Flask (Web framework)
- flask-cors (CORS support)
- SQLAlchemy (Database ORM)
- numpy (Numerical computing)
- pandas (Data analysis)
- scikit-learn (Machine learning)
- python-dotenv (Environment variables)

All dependencies will be installed automatically with:
```bash
pip install -r requirements.txt
```

---

## 🎯 **Next Steps After Starting Backend**

1. ✅ Backend running? Check for "Backend Connected" badge
2. ✅ Go to Predictions page
3. ✅ Fill in food sample details
4. ✅ Click "Run AI Prediction"
5. ✅ View results on Results page

---

## 💡 **Pro Tips**

### **Keep Terminal Open**
Don't close the terminal where backend is running. You need it to process API requests.

### **Check Backend Logs**
Watch the terminal for API request logs:
```
INFO: "POST /api/predict/spoilage HTTP/1.1" 200
```

### **Restart Backend After Code Changes**
If you modify backend code:
1. Stop backend (Ctrl+C)
2. Restart: `python run.py`

### **Use Virtual Environment Always**
Always activate virtual environment before running backend:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

---

## 🔧 **Quick Commands Reference**

```bash
# Navigate to backend
cd backend

# Activate environment
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run backend
python run.py

# Stop backend
Ctrl+C

# Check health
curl http://localhost:5000/api/health
```

---

## ✨ **Success Indicators**

You'll know everything is working when:
- ✅ Terminal shows "Running on http://127.0.0.1:5000"
- ✅ Browser shows "Backend Connected" (green badge)
- ✅ `http://localhost:5000/api/health` returns JSON
- ✅ Predictions page successfully submits forms
- ✅ Results page displays prediction data

---

**Your backend is ready! Just follow the 3 steps above and you're all set! 🚀**
