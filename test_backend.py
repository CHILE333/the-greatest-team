#!/usr/bin/env python3
"""
Test script to verify backend API endpoints are working correctly.
Run this script after starting the Django development server.
"""

import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_registration():
    """Test user registration endpoint"""
    print("Testing user registration...")
    data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpassword123",
        "password2": "testpassword123",
        "first_name": "Test",
        "last_name": "User"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/auth/register/", json=data)
        if response.status_code == 201:
            print("✅ Registration test passed")
            return response.json()
        else:
            print(f"❌ Registration test failed: {response.status_code}")
            print(response.json())
            return None
    except Exception as e:
        print(f"❌ Registration test error: {e}")
        return None

def test_login():
    """Test user login endpoint"""
    print("Testing user login...")
    data = {
        "username": "testuser",
        "password": "testpassword123"
    }
    
    try:
        session = requests.Session()
        response = session.post(f"{BASE_URL}/auth/login/", json=data)
        if response.status_code == 200:
            print("✅ Login test passed")
            return session, response.json()
        else:
            print(f"❌ Login test failed: {response.status_code}")
            print(response.json())
            return None, None
    except Exception as e:
        print(f"❌ Login test error: {e}")
        return None, None

def test_file_upload(session):
    """Test file upload endpoint"""
    print("Testing file upload...")
    
    # Create a test file
    with open("test_file.txt", "w") as f:
        f.write("This is a test file for upload")
    
    try:
        with open("test_file.txt", "rb") as f:
            files = {"file": f}
            response = session.post(f"{BASE_URL}/projects/1/upload/", files=files)
        
        if response.status_code == 201:
            print("✅ File upload test passed")
            return response.json()
        else:
            print(f"❌ File upload test failed: {response.status_code}")
            print(response.json())
            return None
    except Exception as e:
        print(f"❌ File upload test error: {e}")
        return None
    finally:
        # Clean up test file
        import os
        if os.path.exists("test_file.txt"):
            os.remove("test_file.txt")

def test_current_user(session):
    """Test current user endpoint"""
    print("Testing current user endpoint...")
    
    try:
        response = session.get(f"{BASE_URL}/auth/current-user/")
        if response.status_code == 200:
            print("✅ Current user test passed")
            return response.json()
        else:
            print(f"❌ Current user test failed: {response.status_code}")
            print(response.json())
            return None
    except Exception as e:
        print(f"❌ Current user test error: {e}")
        return None

def main():
    """Run all tests"""
    print("Starting backend API tests...\n")
    
    # Test registration
    user_data = test_registration()
    if not user_data:
        print("\n❌ Registration failed, cannot continue with other tests")
        return
    
    print()
    
    # Test login
    session, login_data = test_login()
    if not session:
        print("\n❌ Login failed, cannot continue with authenticated tests")
        return
    
    print()
    
    # Test current user (requires authentication)
    current_user = test_current_user(session)
    
    print()
    
    # Test file upload (requires authentication)
    upload_result = test_file_upload(session)
    
    print("\n" + "="*50)
    if user_data and session and current_user:
        print("🎉 All tests completed successfully!")
        print(f"Registered user: {user_data['username']}")
        print(f"Logged in user: {current_user['username']}")
        if upload_result:
            print(f"File uploaded: {upload_result['name']}")
    else:
        print("⚠️  Some tests failed. Please check the output above.")

if __name__ == "__main__":
    main()
