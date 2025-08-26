from django.urls import path
from . import views

urlpatterns = [
    # Authentication
    path('auth/register/', views.register_user, name='register'),
    path('auth/login/', views.login_user, name='login'),
    path('auth/logout/', views.logout_user, name='logout'),
    path('auth/current-user/', views.current_user, name='current_user'),
    
    # Team Members
    path('team/', views.TeamMemberList.as_view(), name='team-list'),
    path('team/<int:pk>/', views.TeamMemberDetail.as_view(), name='team-detail'),
    
    # Projects
    path('projects/', views.ProjectList.as_view(), name='project-list'),
    path('projects/<int:pk>/', views.ProjectDetail.as_view(), name='project-detail'),
    path('projects/<int:project_id>/upload/', views.upload_project_file, name='project-upload'),
    
    # Meetings
    path('meetings/', views.MeetingList.as_view(), name='meeting-list'),
    path('meetings/<int:pk>/', views.MeetingDetail.as_view(), name='meeting-detail'),
    
    # Chat
    path('chat/', views.ChatMessageList.as_view(), name='chat-list'),
]
