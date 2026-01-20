# contact-management-app

## Project Idea
This project is a simple **Contact Management Application**.
It helps users to store contact details such as **Name, Email, and Phone Number**.

The application allows users to:
- Add new contacts
- View all saved contacts
- Delete contacts

All contact data is stored permanently in a **PostgreSQL database**.

---

## Tech Stack
- **Frontend:** React with Vite
- **Backend:** FastAPI (Python)
- **Database:** PostgreSQL
---

## How to Run the Project

1. Install PostgreSQL on your system.
2. Create a database named `contact_db`.

3. Open the project folder in VS Code.

4. Run the Backend:
   - Open terminal
   - Go to backend folder:
     cd backend
   - Install required packages:
     pip install -r requirements.txt
   - Start the backend server:
     uvicorn main:app --reload

5. Run the Frontend:
   - Open a new terminal
   - Go to frontend folder:
     cd frontend
   - Install required packages:
     npm install
   - Start the frontend:
     npm run dev

6. Open browser and go to:
    localhost
