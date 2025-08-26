from django.contrib import admin
from .models import TeamMember, Project, ProjectFile, Meeting, ChatMessage

@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'role', 'created_at']
    search_fields = ['name', 'role']
    list_filter = ['role', 'created_at']

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'progress', 'deadline', 'created_at']
    search_fields = ['title', 'description']
    list_filter = ['progress', 'deadline', 'created_at']
    filter_horizontal = ['team_members']

@admin.register(ProjectFile)
class ProjectFileAdmin(admin.ModelAdmin):
    list_display = ['name', 'project', 'uploaded_at']
    search_fields = ['name', 'project__title']
    list_filter = ['uploaded_at']

@admin.register(Meeting)
class MeetingAdmin(admin.ModelAdmin):
    list_display = ['title', 'scheduled_time', 'duration', 'created_at']
    search_fields = ['title', 'description']
    list_filter = ['scheduled_time', 'created_at']
    filter_horizontal = ['participants']

@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ['sender', 'message_preview', 'timestamp', 'room']
    search_fields = ['sender__name', 'message']
    list_filter = ['timestamp', 'room']
    
    def message_preview(self, obj):
        return obj.message[:50] + '...' if len(obj.message) > 50 else obj.message
    message_preview.short_description = 'Message'
