# Nexcart - Fullstack E-Commerce Platform

Welcome to the Nexcart E-Commerce project! This guide will walk you through exactly how to start the application from scratch for your presentation.

## Prerequisites
Ensure you have the following installed on your system:
- **Java 17+**
- **Node.js**
- **MySQL Server 8.0+**
- **Eclipse IDE** (or another Java IDE)

---

## 🗄️ Step 1: Start the MySQL Database

Your Spring Boot backend connects to a local MySQL database. 
Since you are on Windows, MySQL runs as a background service and usually starts automatically when you turn on your PC.

**To verify or manually start the database:**
1. Press `Win + R` on your keyboard, type `services.msc`, and hit Enter.
2. Scroll down the list of services to find **`MySQL80`** (or just `MySQL`).
3. Check the "Status" column. If it says **Running**, you are good to go!
4. If it is blank or stopped, right-click it and select **Start**.

*Note: The application is configured to connect using the username `root` and password `root`. It will automatically create the `ecommerce` database if it doesn't exist.*

---

## ⚙️ Step 2: Start the Java Backend

The easiest way to run the backend is through your IDE, as it handles the Maven dependencies automatically.

### Running via Eclipse IDE
1. Open **Eclipse IDE**.
2. If the project isn't open, go to `File > Import > Maven > Existing Maven Projects` and select the `backend` folder.
3. In the **Package Explorer** on the left side, expand the `backend` project.
4. Navigate to `src/main/java` -> `com.ecommerce.backend`.
5. Right-click on the `BackendApplication.java` file.
6. Select **Run As > Java Application**.
7. Wait for the Eclipse Console at the bottom to say `Started BackendApplication in X seconds`. 

*(The backend API is now running on `http://localhost:8080`)*

---

## 🌐 Step 3: Start the React Frontend

The frontend must be started from the command line.

1. Open a new terminal window (PowerShell or Command Prompt).
2. Navigate to your project's frontend directory:
   ```powershell
   cd c:\Users\Adithya\OneDrive\Desktop\intern-proj\frontend
   ```
3. *(Only needed if you haven't run it in a while)* Install the required Node packages:
   ```powershell
   npm install
   ```
4. Start the Vite development server:
   ```powershell
   npm run dev
   ```
5. The terminal will print a local URL, typically **`http://localhost:5173/`**. 
6. Copy that link into your web browser or `Ctrl + Click` it to view the live application!

---

### Troubleshooting
- **Frontend says "Registration failed" or doesn't load products:** Your backend server is offline or crashed. Check the Eclipse console.
- **Backend crashes with `Access denied for user 'root'@'localhost'`:** Open `backend/src/main/resources/application.properties` and change the password from `root` to your actual MySQL password.

🎉 **You are all set for your presentation! Good luck!**
