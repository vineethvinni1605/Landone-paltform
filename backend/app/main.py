from fastapi import FastAPI

app = FastAPI(
    title="LandOne API",
    description="Digital land marketplace for Mahabubnagar, Telangana, India.",
    version="0.1.0"
)


@app.get("/", tags=["General"])
def root():
    return {
        "application": "LandOne",
        "message": "Welcome to LandOne API",
        "version": "0.1.0",
        "market": {
            "district": "Mahabubnagar",
            "state": "Telangana",
            "country": "India",
            "currency": "INR"
        }
    }


@app.get("/api/v1/health", tags=["System"])
def health_check():
    return {
        "status": "healthy",
        "service": "LandOne Backend",
        "version": "0.1.0"
    }
