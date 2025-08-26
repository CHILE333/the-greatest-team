import requests
import json

# Test the API endpoints
BASE_URL = "http://localhost:8000/api"

def test_api_endpoints():
    print("Testing API endpoints...")
    
    # Test team endpoint
    try:
        response = requests.get(f"{BASE_URL}/team/")
        print(f"Team endpoint: {response.status_code}")
        if response.status_code == 200:
            print("✓ Team endpoint working")
        else:
            print("✗ Team endpoint failed")
    except Exception as e:
        print(f"✗ Team endpoint error: {e}")
    
    # Test projects endpoint
    try:
        response = requests.get(f"{BASE_URL}/projects/")
        print(f"Projects endpoint: {response.status_code}")
        if response.status_code == 200:
            print("✓ Projects endpoint working")
        else:
            print("✗ Projects endpoint failed")
    except Exception as e:
        print(f"✗ Projects endpoint error: {e}")
    
    # Test auth endpoints
    try:
        response = requests.get(f"{BASE_URL}/auth/current-user/")
        print(f"Current user endpoint: {response.status_code}")
        if response.status_code == 401:  # Should return 401 for unauthenticated
            print("✓ Current user endpoint working (correctly returns 401 for unauthenticated)")
        else:
            print(f"✗ Current user endpoint unexpected status: {response.status_code}")
    except Exception as e:
        print(f"✗ Current user endpoint error: {e}")

if __name__ == "__main__":
    test_api_endpoints()
