import sqlite3

conn = sqlite3.connect('database.db')
c = conn.cursor()

# Subjects Table
c.execute('''
CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
)
''')

# Students Table
c.execute('''
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    subjects TEXT  -- Comma-separated subject names
)
''')

# Insert subjects
c.executemany('INSERT INTO subjects (name) VALUES (?)',
              [('Math',), ('Science',), ('History',), ('English',)])

# Insert students
c.executemany('INSERT INTO students (name, subjects) VALUES (?, ?)',
              [
                  ("Alice", "Math,Science"),
                  ("Bob", "History,English"),
                  ("Charlie", "Math,History,English"),
              ])

conn.commit()
conn.close()

print("✅ Database initialized with sample data")
