# 🚀 Quick Start - Backend Server

## Start the Python Backend in 3 Simple Steps

### Step 1: Open Terminal/Command Prompt

Navigate to your project directory:
```bash
cd backend
```

### Step 2: Activate Virtual Environment

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

### Step 3: Run the Server

```bash
python run.py
```

---

## ✅ Success Indicators

You should see:
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

---

## 🧪 Test the Backend

Open your browser and visit:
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

---

## 🎯 Now Use the Frontend!

1. ✅ Backend is running on port 5000
2. ✅ Frontend is already running in Figma Make
3. ✅ Go to the **Predictions** page
4. ✅ Fill in the form with food sample data
5. ✅ Click **"Run AI Prediction"**
6. ✅ Watch the magic happen! 🎉

---

## 🔴 Stopping the Backend

Press `Ctrl+C` in the terminal to stop the server.

---

## ⚠️ Troubleshooting

### Problem: "python: command not found"
**Solution**: Use `python3` instead of `python`

### Problem: "No module named 'flask'"
**Solution**: 
```bash
pip install -r requirements.txt
```

### Problem: "Port 5000 already in use"
**Solution**: 
1. Find and stop the process using port 5000
2. Or change port in `backend/config.py`

### Problem: Virtual environment not activating
**Solution**:
First create it:
```bash
python -m venv venv
```
Then activate it (see Step 2 above)

---

## 📊 What Happens When You Run It?

1. **Flask Server Starts** on port 5000
2. **Database Initializes** (SQLite)
3. **ML Models Load** (Spoilage Predictor + Shelf Life Estimator)
4. **API Endpoints Ready** (11+ endpoints available)
5. **Ready for Predictions!** ✨

---

## 🎓 For Your Academic Submission

Make sure to:
1. ✅ Keep backend running during demo
2. ✅ Show terminal with backend logs
3. ✅ Demonstrate API calls from frontend
4. ✅ Show database file created
5. ✅ Explain Python code structure

---

**Need Help?** Check `/BACKEND_INTEGRATION_GUIDE.md` for detailed documentation.
