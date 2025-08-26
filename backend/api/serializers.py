from rest_framework import serializers
from django.contrib.auth.models import User
from .models import TeamMember, Project, ProjectFile, Meeting, ChatMessage

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']

class TeamMemberSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = TeamMember
        fields = ['id', 'user', 'name', 'role', 'image', 'bio', 'created_at', 'updated_at']

class ProjectFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectFile
        fields = ['id', 'file', 'name', 'uploaded_at']

class ProjectSerializer(serializers.ModelSerializer):
    team_members = TeamMemberSerializer(many=True, read_only=True)
    files = ProjectFileSerializer(many=True, read_only=True)
    
    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'image', 'progress', 'deadline', 
                 'team_members', 'files', 'created_at', 'updated_at']

class MeetingSerializer(serializers.ModelSerializer):
    participants = TeamMemberSerializer(many=True, read_only=True)
    
    class Meta:
        model = Meeting
        fields = ['id', 'title', 'description', 'scheduled_time', 'duration', 
                 'participants', 'created_at']

class ChatMessageSerializer(serializers.ModelSerializer):
    sender = TeamMemberSerializer(read_only=True)
    
    class Meta:
        model = ChatMessage
        fields = ['id', 'sender', 'message', 'timestamp', 'room']

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2', 'first_name', 'last_name']
    
    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError("Passwords don't match")
        return data
    
    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user
