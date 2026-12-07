from datetime import datetime

# Serializer for a single teacher
def teacher_serializer(teacher) -> dict:
    return {
        "id": str(teacher["_id"]),
        "Name": teacher.get("Name", ""),
        "Email": teacher.get("Email", ""),
        "Category": teacher.get("Category", ""),
        "Description": teacher.get("Description", ""),
        
        "Status": teacher.get("Status", ""),
        "Start_Date": teacher.get("Start_Date").isoformat() if isinstance(teacher.get("Start_Date"), datetime) else teacher.get("Start_Date", ""),
        "End_Date": teacher.get("End_Date").isoformat() if isinstance(teacher.get("End_Date"), datetime) else teacher.get("End_Date", ""),
        "role": teacher.get("role", 2)
    }

# Serializer for a list of teachers
def teachers_serializer(teachers) -> list:
    return [teacher_serializer(t) for t in teachers]
