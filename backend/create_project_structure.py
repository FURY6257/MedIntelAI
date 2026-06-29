import os

folders = [
    "app",
    "app/database",
    "app/models",
    "app/routers",
    "app/schemas",
    "app/services",
    "app/utils",
    "database",
    "datasets",
    "trained_models"
]

files = [
    "app/__init__.py",
    "app/database/__init__.py",
    "app/models/__init__.py",
    "app/routers/__init__.py",
    "app/schemas/__init__.py",
    "app/services/__init__.py",
    "app/utils/__init__.py"
]

print("=" * 50)
print("Creating MedIntel AI Backend Structure")
print("=" * 50)

for folder in folders:
    os.makedirs(folder, exist_ok=True)
    print(f"✓ Folder Created : {folder}")

for file in files:
    with open(file, "a"):
        pass
    print(f"✓ File Created   : {file}")

print("\nProject Structure Created Successfully!")