from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from timetable_utils import generate_timetable
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Connect to SQLite
def get_db():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

# API: Get subjects
@app.route('/api/subjects', methods=['GET'])
def get_subjects():
    db = get_db()
    subjects = db.execute('SELECT * FROM subjects').fetchall()
    return jsonify([dict(row) for row in subjects])

# API: Get students (parse subjects into list)
@app.route('/api/students', methods=['GET'])
def get_students():
    db = get_db()
    students = db.execute('SELECT * FROM students').fetchall()
    result = []
    for row in students:
        student = dict(row)
        if student.get("subjects"):
            student["subjects"] = [s.strip() for s in student["subjects"].split(",")]
        else:
            student["subjects"] = []
        result.append(student)
    return jsonify(result)

# API: Generate timetable
@app.route('/api/generate_timetable', methods=['POST'])
def api_generate_timetable():
    data = request.json
    timetable = generate_timetable(
        data['students'], data['subjects'], data.get('periods_per_day', 6)
    )
    return jsonify(timetable)

if __name__ == '__main__':
    app.run(debug=True)
