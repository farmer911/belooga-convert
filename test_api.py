import httpx

try:
    res = httpx.post(
        "http://127.0.0.1:8000/api/auth/register",
        json={
            "email": "testing@gmail.com",
            "password": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"
        }
    )
    print(f"Status Code: {res.status_code}")
    print(f"Text: {res.text}")
except Exception as e:
    print(f"Error: {e}")
