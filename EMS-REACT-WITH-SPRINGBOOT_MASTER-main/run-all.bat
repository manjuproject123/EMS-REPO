@echo off
echo Starting all EMS services...
 
echo Starting Node.js Auth Backend on port 5001...
start "Node.js Auth Backend" cmd /c "cd /d "%~dp0EMS-React-With-SpringBoot-master\Backend" && node server.mjs"
        
echo Starting Spring Boot Backend on port 8081...
start "Spring Boot Backend" cmd /c "cd /d "%~dp0EMS-React-With-SpringBoot-master\employee" && mvnw.cmd spring-boot:run"
 
echo Starting React Frontend on http://localhost:5173/...
start "React Frontend" cmd /c "cd /d "%~dp0EMS-React-With-SpringBoot-master\src\Emp React" && npm run dev"
 
echo All services launched!
pause