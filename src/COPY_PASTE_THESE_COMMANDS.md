# 🚀 COPY & PASTE THESE COMMANDS

## ⚠️ **IMPORTANT: Read This First!**

**Your Error:** `TypeError: Failed to fetch`  
**What it means:** Python backend is NOT running  
**Solution:** Follow commands below 👇

---

## 📍 **STEP 1: Find Your Project Location**

Open Terminal/Command Prompt and run:

```bash
pwd
```

This shows where you are. You need to navigate to your project folder.

---

## 📍 **STEP 2: Navigate to Your Project**

If you're not in your project folder, navigate there:

```bash
# Example - replace with YOUR actual path:
cd ~/Desktop/your-project-name
# or
cd ~/Documents/your-project-name
# or
cd ~/Downloads/your-project-name
```

**Not sure where your project is?** Run this to search:

```bash
cd ~
find . -name "App.tsx" -type f 2>/dev/null
```

This will show the full path to your project.

---

## 🎯 **STEP 3: Copy & Paste Commands (ONE AT A TIME!)**

### **🔹 For Windows Users:**

```cmd
cd backend
```
Press Enter. Wait.

```cmd
python -m venv venv
```
Press Enter. Wait 10-30 seconds.

```cmd
venv\Scripts\activate
```
Press Enter. You should see `(venv)` appear.

```cmd
pip install -r requirements.txt
```
Press Enter. Wait 1-2 minutes (downloads packages).

```cmd
python run.py
```
Press Enter. Backend starts! ✅

---

### **🔹 For macOS/Linux Users:**

```bash
cd backend
```
Press Enter. Wait.

```bash
python3 -m venv venv
```
Press Enter. Wait 10-30 seconds.

```bash
source venv/bin/activate
```
Press Enter. You should see `(venv)` appear.

```bash
pip3 install -r requirements.txt
```
Press Enter. Wait 1-2 minutes (downloads packages).

```bash
python3 run.py
```
Press Enter. Backend starts! ✅

---

## ✅ **SUCCESS SCREEN - You Should See:**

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
  GET  /api/dashboard/stats           - Dashboard statistics
  POST /api/cold-chain/sensors        - Add sensor reading
  POST /api/packaging/simulate        - Simulate packaging impact
  POST /api/reports/generate          - Generate reports
  POST /api/batch/analyze             - Batch analysis
  GET  /api/alerts                    - Get alerts
======================================================================

Press Ctrl+C to stop the server

 * Running on http://127.0.0.1:5000
 * Running on http://192.168.x.x:5000
```

**🎉 IF YOU SEE THIS = SUCCESS! DON'T CLOSE THIS TERMINAL!**

---

## 🧪 **TEST IT WORKS:**

### **Test 1: Open Browser**
Go to: http://localhost:5000/api/health

Should show:
```json
{
  "status": "healthy",
  "timestamp": "2024-12-04...",
  "version": "1.0.0"
}
```

### **Test 2: Check Your App**
1. Go back to your Figma Make application
2. Look for green badge: **✅ Backend Connected**
3. Error should be GONE!

---

## 🎯 **NOW USE YOUR APP:**

1. ✅ Backend terminal is open and running
2. ✅ Green badge shows "Backend Connected"
3. Click **"Predictions"** in sidebar
4. Fill in food details
5. Click **"Run AI Prediction"**
6. Watch real AI analysis happen!
7. View results on Results page

---

## 🐛 **TROUBLESHOOTING:**

### **❌ Error: "python: command not found"**

**Solution:** Use `python3` instead:

```bash
python3 -m venv venv
python3 run.py
```

---

### **❌ Error: "cd: backend: No such file or directory"**

**You're not in your project folder!**

**Solution:**

```bash
# Check where you are
pwd

# List folders here
ls

# Look for your project folder, then:
cd YOUR-PROJECT-FOLDER-NAME

# THEN navigate to backend:
cd backend
```

---

### **❌ Error: "No module named 'flask'"**

**You forgot to install dependencies!**

**Solution:**

```bash
# Make sure you're in backend folder
cd backend

# Make sure virtual environment is activated (you see "(venv)")
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Now run backend
python run.py
```

---

### **❌ Error: "Port 5000 already in use"**

**Something else is using port 5000!**

**Windows Solution:**
```cmd
netstat -ano | findstr :5000
```
Look for the PID (last number), then:
```cmd
taskkill /PID <number> /F
```

**Mac/Linux Solution:**
```bash
lsof -ti:5000 | xargs kill -9
```

Then start backend again:
```bash
python run.py
```

---

### **❌ Virtual Environment Won't Activate**

**Windows PowerShell blocked?**

Run PowerShell as Administrator, then:
```powershell
Set-ExecutionPolicy RemoteSigned
```

Then try activating again:
```powershell
venv\Scripts\activate
```

---

### **✅ Backend Running but Still Shows Error**

**Solution:**
1. Stop backend: Press `Ctrl+C`
2. Restart backend: `python run.py`
3. Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
4. Check firewall isn't blocking localhost
5. Try http://127.0.0.1:5000/api/health instead

---

## 📋 **QUICK REFERENCE CARD**

### **First Time Setup:**
```bash
cd your-project-folder
cd backend
python -m venv venv
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
python run.py
```

### **Every Time After:**
```bash
cd your-project-folder/backend
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
python run.py
```

### **To Stop Backend:**
Press `Ctrl+C` in the terminal

---

## 💡 **PRO TIPS:**

### **Tip 1: Keep Terminal Visible**
Don't minimize it. You'll see API requests in real-time:
```
INFO: "POST /api/predict/spoilage HTTP/1.1" 200
```

### **Tip 2: Two Terminals**
- Terminal 1: Run backend (keep open)
- Terminal 2: For testing/debugging

### **Tip 3: Bookmark This**
Bookmark http://localhost:5000/api/health to quickly test if backend is running

### **Tip 4: Create Shortcut (Advanced)**

**Windows - Create `start.bat`:**
```batch
@echo off
cd backend
call venv\Scripts\activate
python run.py
pause
```

**Mac/Linux - Create `start.sh`:**
```bash
#!/bin/bash
cd backend
source venv/bin/activate
python run.py
```

Make executable: `chmod +x start.sh`

Then just double-click to start!

---

## 🎯 **FINAL CHECKLIST:**

Before using the app, verify:

- [ ] Terminal is open with backend running
- [ ] Terminal shows "Running on http://127.0.0.1:5000"
- [ ] Browser at http://localhost:5000/api/health shows JSON
- [ ] App shows green "Backend Connected" badge
- [ ] No error messages in app

**If ALL checked = You're ready to use the system! 🚀**

---

## 📞 **STILL STUCK?**

1. **Check if Python is installed:**
   ```bash
   python --version
   # or
   python3 --version
   ```
   Should show: `Python 3.8.x` or higher

2. **Check if pip is installed:**
   ```bash
   pip --version
   # or
   pip3 --version
   ```

3. **If Python isn't installed:**
   - Windows: Download from https://python.org
   - Mac: `brew install python3`
   - Linux: `sudo apt install python3 python3-pip`

---

## ✨ **YOUR NEXT STEPS:**

Once backend is running:

1. ✅ Go to **Dashboard** page - See live statistics
2. ✅ Go to **Predictions** page - Run food analysis
3. ✅ Go to **Results** page - View AI predictions
4. ✅ Go to **Cold Chain** page - Monitor sensors
5. ✅ Go to **Packaging** page - Simulate packaging
6. ✅ Go to **Reports** page - Generate reports
7. ✅ Go to **Settings** page - Configure system

**All buttons now connect to real Python API! 🎉**

---

**Last Updated:** December 4, 2024  
**System:** AI Spoilage Prediction Dashboard  
**Backend:** Python Flask with Machine Learning

---

## 🚨 **EMERGENCY QUICK FIX:**

If nothing else works, try this complete reset:

```bash
# Delete old virtual environment
rm -rf backend/venv  # Mac/Linux
rmdir /s backend\venv  # Windows

# Start fresh
cd backend
python3 -m venv venv
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
pip3 install -r requirements.txt
python3 run.py
```

---

**You got this! 💪 Just follow the commands step-by-step!**
