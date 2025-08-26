# The Greatest Team - Django Backend

A comprehensive Django REST API backend for the Greatest Team collaboration platform.

## Features

- **User Authentication**: Register, login, logout functionality
- **Team Management**: CRUD operations for team members
- **Project Management**: Create, update, delete projects with progress tracking
- **File Uploads**: Support for various file types (images, 3D models, documents)
- **Meeting Scheduling**: Create and manage team meetings
- **Real-time Chat**: WebSocket-based chat functionality
- **RESTful API**: Clean API endpoints for frontend integration

## Setup Instructions

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**:
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Run migrations**:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser** (optional):
   ```bash
   python manage.py createsuperuser
   ```

7. **Run development server**:
   ```bash
   python manage.py runserver
   ```

The server will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/current-user/` - Get current user info

### Team Members
- `GET /api/team/` - List all team members
- `GET /api/team/{id}/` - Get specific team member

### Projects
- `GET /api/projects/` - List all projects
- `POST /api/projects/` - Create new project
- `GET /api/projects/{id}/` - Get specific project
- `PUT /api/projects/{id}/` - Update project
- `DELETE /api/projects/{id}/` - Delete project
- `POST /api/projects/{id}/upload/` - Upload file to project

### Meetings
- `GET /api/meetings/` - List all meetings
- `POST /api/meetings/` - Create new meeting
- `GET /api/meetings/{id}/` - Get specific meeting

### Chat
- `GET /api/chat/` - List chat messages (supports room parameter)
- `POST /api/chat/` - Send new chat message

## File Upload Support

The backend supports various file types:
- Images: `.png`, `.jpg`, `.jpeg`
- 3D Models: `.blend`, `.max`, `.fbx`, `.obj`
- Archives: `.rar`, `.zip`
- Documents: `.pdf`, `.doc`, `.docx`

Maximum file size: 50MB

## Database

Uses SQLite by default (development). For production, consider using PostgreSQL.

## Admin Interface

Access the Django admin at `http://localhost:8000/admin/` with superuser credentials.

## CORS Configuration

Configured to allow requests from:
- `http://localhost:3000`
- `http://127.0.0.1:3000`
- `http://localhost:5173`
- `http://127.0.0.1:5173`

## Testing

Run the test script to verify API endpoints:
```bash
python test_api.py
```

## Production Deployment

For production deployment:
1. Set `DEBUG = False`
2. Set proper `SECRET_KEY`
3. Configure proper database (PostgreSQL recommended)
4. Set up proper CORS origins
5. Configure static file serving
6. Set `SESSION_COOKIE_SECURE = True`
7. Use HTTPS

## Dependencies

- Django 4.0+
- Django REST Framework
- django-cors-headers
- Pillow (for image processing)
- Channels (for WebSocket support)
- python-decouple (for environment variables)
