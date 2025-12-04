# 🚨 START HERE - Your Backend is NOT Running!

## ⚠️ **ERROR: "TypeError: Failed to fetch"**

This means: **The Python server is not started!**

---

## ✅ **SOLUTION: Follow These Steps EXACTLY**

### **📍 STEP 1: Open Terminal**

**Windows:**
- Press `Windows Key` + `R`
- Type: `cmd`
- Press Enter

**Mac:**
- Press `Command` + `Space`
- Type: `Terminal`
- Press Enter

**Linux:**
- Press `Ctrl` + `Alt` + `T`

---

### **📍 STEP 2: Find Your Project**

In the terminal, type this and press Enter:

```bash
pwd
```

**You'll see something like:**
```
C:\Users\YourName\Documents\
```
or
```
/Users/yourname/Documents/
```

**This is where you are right now.**

---

### **📍 STEP 3: Navigate to Your Project**

**Your project folder is probably in one of these locations:**

Try this (Desktop):
```bash
cd Desktop
ls
```

Or this (Documents):
```bash
cd Documents
ls
```

Or this (Downloads):
```bash
cd Downloads
ls
```

**Look for your project folder name in the list!**

Once you find it, do:
```bash
cd YOUR-PROJECT-FOLDER-NAME
```

Example:
```bash
cd spoilage-prediction
```

---

### **📍 STEP 4: Verify You're in the Right Place**

Type this:
```bash
ls
```

**You MUST see these folders:**
- `backend`
- `components`
- `services`

**If you DON'T see these, you're in the wrong place! Go back to Step 3.**

---

### **📍 STEP 5: Go to Backend Folder**

```bash
cd backend
```

---

### **📍 STEP 6: Check What's Inside**

```bash
ls
```

**You MUST see:**
- `run.py`
- `app.py`
- `requirements.txt`

**If you DON'T see these files, you're in the wrong folder!**

---

### **📍 STEP 7: Create Virtual Environment (FIRST TIME ONLY)**

Type this command and press Enter:

```bash
python -m venv venv
```

**Wait 10-30 seconds.** You'll see your cursor come back.

**❌ If you get "python: command not found":**
Try this instead:
```bash
python3 -m venv venv
```

---

### **📍 STEP 8: Activate Virtual Environment**

**Windows - Copy this EXACTLY:**
```cmd
venv\Scripts\activate
```

**Mac/Linux - Copy this EXACTLY:**
```bash
source venv/bin/activate
```

**✅ SUCCESS SIGN:** You'll see `(venv)` at the start of your terminal line!

Example:
```
(venv) C:\Users\You\project\backend>
```
or
```
(venv) user@computer:~/project/backend$
```

**If you DON'T see `(venv)`, the activation failed! Try the command again.**

---

### **📍 STEP 9: Install Dependencies (FIRST TIME ONLY)**

```bash
pip install -r requirements.txt
```

**This will take 1-2 minutes.** You'll see lots of text scrolling. Wait for it to finish.

**❌ If you get "pip: command not found":**
Try:
```bash
pip3 install -r requirements.txt
```

---

### **📍 STEP 10: START THE BACKEND! 🚀**

```bash
python run.py
```

**❌ If "python" doesn't work:**
```bash
python3 run.py
```

---

## ✅ **SUCCESS! You Should See This:**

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

 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment.
 * Running on http://127.0.0.1:5000
 * Running on http://192.168.x.x:5000
Press CTRL+C to quit
 * Restarting with stat
 * Debugger is active!
 * Debugger PIN: xxx-xxx-xxx
```

---

## 🎉 **IF YOU SEE THE ABOVE = SUCCESS!**

### **⚠️ CRITICAL: DO NOT CLOSE THIS TERMINAL!**

The backend needs to keep running in this terminal window.

---

## 🧪 **TEST IT WORKS:**

### **Test 1: Open Your Web Browser**

Go to this URL:
```
http://localhost:5000/api/health
```

**You should see:**
```json
{
  "status": "healthy",
  "timestamp": "2024-12-04T12:34:56.789Z",
  "version": "1.0.0"
}
```

### **Test 2: Check Your Application**

1. Go back to your Figma Make app
2. Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac) to hard refresh
3. Look at the top-right corner
4. You should see: **✅ Backend Connected** (green)

### **Test 3: Use the Predictions Page**

1. Click "Predictions" in the sidebar
2. The red error should be GONE
3. You should see a green message: "Backend Connected"
4. Fill in the form
5. Click "Run AI Prediction"
6. It should work!

---

## 🐛 **STILL HAVING ISSUES?**

### **Issue: Virtual Environment Won't Activate**

**Windows PowerShell:**
1. Right-click PowerShell
2. Choose "Run as Administrator"
3. Type: `Set-ExecutionPolicy RemoteSigned`
4. Press Y and Enter
5. Try activating again

**Mac/Linux:**
Make sure you're using:
```bash
source venv/bin/activate
```
Not just `venv/bin/activate`

---

### **Issue: "Port 5000 already in use"**

Something else is using port 5000. Kill it:

**Windows:**
```cmd
netstat -ano | findstr :5000
```
Look for the number at the end (PID), then:
```cmd
taskkill /PID 12345 /F
```
(Replace 12345 with the actual number)

**Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

Then try `python run.py` again.

---

### **Issue: "No module named 'flask'"**

You forgot to install dependencies OR virtual environment isn't activated.

Check if you see `(venv)` at the start of your terminal.

If NO `(venv)`:
```bash
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows
```

Then:
```bash
pip install -r requirements.txt
```

---

### **Issue: Can't Find Project Folder**

Try this search command:

**Mac/Linux:**
```bash
cd ~
find . -name "run.py" -path "*/backend/*" 2>/dev/null
```

**Windows:**
```cmd
cd %USERPROFILE%
dir run.py /s /b | findstr backend
```

This will show you the full path to your project.

---

## 📋 **QUICK CHECKLIST**

Before the backend will work, ALL of these must be true:

- [ ] You opened Terminal/Command Prompt
- [ ] You navigated to your project folder
- [ ] You went into the `backend` folder (`cd backend`)
- [ ] You can see `run.py` when you type `ls`
- [ ] You created virtual environment (`python -m venv venv`)
- [ ] You activated it (see `(venv)` in your terminal)
- [ ] You installed dependencies (`pip install -r requirements.txt`)
- [ ] You ran `python run.py`
- [ ] Terminal shows "Running on http://127.0.0.1:5000"
- [ ] Terminal is still OPEN and running
- [ ] http://localhost:5000/api/health shows JSON in browser

**If ANY of these is NOT checked, the backend won't work!**

---

## ⚡ **ULTRA-QUICK COPY-PASTE (If You Know Where Your Project Is)**

**If your project is in Desktop/my-project:**

```bash
cd ~/Desktop/my-project/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python run.py
```

**Replace `~/Desktop/my-project` with your actual path!**

---

## 🎯 **AFTER BACKEND IS RUNNING:**

1. ✅ Keep terminal OPEN
2. ✅ Go to your app
3. ✅ Hard refresh (Ctrl+Shift+R)
4. ✅ See green "Backend Connected"
5. ✅ Use all features!

---

## 📞 **SCREENSHOT YOUR TERMINAL**

If you're still stuck:
1. Take a screenshot of your terminal
2. Show what you see when you type each command
3. This will help debug the issue

---

**The backend MUST be running for the app to work! Follow these steps exactly! 🚀**
