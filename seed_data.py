import sqlite3
import random
import os

# Đảm bảo lưu đúng vào file database mà app.py đang đọc
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(BASE_DIR, 'hotel_data.db')

conn = sqlite3.connect(db_path)
c = conn.cursor()

# Tạo bảng nếu chưa có
c.execute('''CREATE TABLE IF NOT EXISTS SensorReadings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            RoomNumber TEXT, Temperature REAL, Humidity REAL, Motion INTEGER, Smoke INTEGER, Timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )''')

print("[*] Đang tiến hành bơm dữ liệu giả lập cho 200 phòng...")

# Bơm 200 phòng
for floor in range(1, 11):
    for room in range(1, 21):
        room_num = f"room{floor}{room:02d}" # Ví dụ: room101, room1002
        temp = round(random.uniform(20.0, 26.0), 1)
        hum = round(random.uniform(50.0, 65.0), 1)
        motion = random.choice([0, 1])
        smoke = random.randint(10, 50)
        
        c.execute("INSERT INTO SensorReadings (RoomNumber, Temperature, Humidity, Motion, Smoke) VALUES (?, ?, ?, ?, ?)",
                  (room_num, temp, hum, motion, smoke))

conn.commit()
conn.close()

print("[+] Bơm dữ liệu thành công! Hãy quay lại trình duyệt và F5.")