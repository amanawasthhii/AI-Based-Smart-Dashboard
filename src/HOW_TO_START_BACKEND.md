# 🚀 How to Start the Python Backend

## ⚠️ **Your Error: "Access to localhost was denied"**

This means the Python Flask backend is **NOT RUNNING**. You need to start it first!

---

## ✅ **Solution: 3 Simple Steps**

### **Step 1: Open Terminal/Command Prompt**

**Windows:**
- Press `Windows Key + R`
- Type `cmd` and press Enter

**macOS:**
- Press `Cmd + Space`
- Type `Terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

---

### **Step 2: Navigate to Your Project**

```bash
# Example: If your project is in Documents
cd Documents/your-project-name

# Or if it's on Desktop
cd Desktop/your-project-name

# Verify you're in the right place (you should see 'backend' folder)
ls        # macOS/Linux
dir       # Windows
```

---

### **Step 3: Run These Commands**

Copy and paste these commands **one by one**:

#### **First Time Setup (Only Once):**

```bash
# Go to backend folder
cd backend

# Create virtual environment
python -m venv venv

# If python doesn't work, try python3:
# python3 -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# If pip doesn't work, try pip3:
# pip3 install -r requirements.txt
```

#### **Every Time You Want to Start the Backend:**

```bash
# Make sure you're in the backend folder
cd backend

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Run the backend
python run.py

# If python doesn't work:
# python3 run.py
```

---

## ✅ **Success! You'll See This:**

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
 * Running on http://192.168.x.x:5000
```

**✅ DON'T CLOSE THIS TERMINAL!** The backend needs to keep running.

---

## ✅ **Verify It's Working**

### **Method 1: Check Browser**

1. Keep the terminal open with backend running
2. Open your web browser
3. Go to: http://localhost:5000/api/health
4. You should see:
   ```json
   {
     "status": "healthy",
     "timestamp": "2024-12-04T...",
     "version": "1.0.0"
   }
   ```

### **Method 2: Check Your Application**

1. Go back to your Figma Make application
2. Look at the top-right corner
3. You should see: **✅ Backend Connected** (green badge)
4. Below the header on Predictions page, you should see a green alert:
   ```
   ✅ Backend Connected
   Python Flask backend is running on http://localhost:5000
   ```

---

## 🎯 **Now Use the Application**

1. ✅ Backend is running (terminal is open)
2. ✅ Badge shows "Backend Connected"
3. Go to **Predictions** page (click in sidebar)
4. Fill in the food sample form
5. Click **"Run AI Prediction"**
6. Watch it connect to Python backend!
7. View results on Results page

---

## 🐛 **Common Issues & Solutions**

### **Issue 1: "python: command not found"**

**Try this instead:**
```bash
python3 -m venv venv
python3 run.py
```

---

### **Issue 2: "No module named 'flask'"**

**Solution:**
```bash
# Make sure you're in backend folder
cd backend

# Make sure virtual environment is activated
# You should see (venv) at the start of your terminal line

# Install dependencies
pip install -r requirements.txt

# If pip doesn't work:
pip3 install -r requirements.txt
```

---

### **Issue 3: "Port 5000 already in use"**

**Solution - Kill the process:**

**Windows:**
```bash
netstat -ano | findstr :5000
# Find the PID (last number)
taskkill /PID <number> /F
```

**macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

Then try running backend again:
```bash
python run.py
```

---

### **Issue 4: Virtual Environment Not Activating**

**Windows:**
```bash
# If activation is blocked, run PowerShell as Administrator:
Set-ExecutionPolicy RemoteSigned

# Then try again:
venv\Scripts\activate
```

**macOS/Linux:**
```bash
# Make sure you're using the correct command:
source venv/bin/activate

# Check if it's activated (you'll see (venv) in your prompt):
# (venv) user@computer:~/project/backend$
```

---

### **Issue 5: Still Showing "Backend Offline"**

**Checklist:**

1. ✅ Is the terminal with backend still open?
2. ✅ Does it say "Running on http://127.0.0.1:5000"?
3. ✅ Can you access http://localhost:5000/api/health in browser?
4. ✅ Did you refresh your Figma Make application?
5. ✅ Is your firewall blocking localhost connections?

**If all fail:**
1. Stop backend (Ctrl+C in terminal)
2. Close terminal
3. Open new terminal
4. Start fresh from Step 2

---

## 📝 **Quick Reference Card**

```bash
# EVERY TIME YOU START WORKING:

1. Open Terminal
2. cd backend
3. venv\Scripts\activate           # Windows
   source venv/bin/activate        # Mac/Linux
4. python run.py

# TO STOP BACKEND:
Press Ctrl+C in the terminal

# TO START AGAIN:
Just run step 4: python run.py
(virtual environment should still be activated)
```

---

## 💡 **Pro Tips**

### **Tip 1: Keep Terminal Visible**
Keep the terminal window visible while using the application so you can see API request logs.

### **Tip 2: Create a Shortcut Script**

**Windows (create `start-backend.bat`):**
```batch
@echo off
cd backend
call venv\Scripts\activate
python run.py
pause
```

**macOS/Linux (create `start-backend.sh`):**
```bash
#!/bin/bash
cd backend
source venv/bin/activate
python run.py
```

Make executable: `chmod +x start-backend.sh`

Then just double-click to start!

### **Tip 3: Use Two Terminals**
- Terminal 1: Run backend (keep open)
- Terminal 2: For testing commands, checking files, etc.

---

## ✨ **You're Ready!**

Once you see:
- ✅ Terminal shows "Running on http://127.0.0.1:5000"
- ✅ Application shows "Backend Connected" badge
- ✅ http://localhost:5000/api/health works

**Your system is fully operational! Start making predictions! 🔬✨**

---

## 📞 **Need More Help?**

Check these files in your project:
- `README.md` - Complete system documentation
- `START_PYTHON_BACKEND.md` - Detailed setup guide
- `BACKEND_INTEGRATION_GUIDE.md` - Technical integration details
- `INTEGRATION_COMPLETE.md` - Feature list and testing guide

---

**Last Updated:** December 4, 2024  
**For:** AI Spoilage Prediction System  
**Backend Version:** 1.0.0
