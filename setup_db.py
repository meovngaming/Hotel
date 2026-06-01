import sqlite3

def create_database():
    # Kết nối (hoặc tạo mới nếu chưa có) file database
    conn = sqlite3.connect('hotel_management.db')
    cursor = conn.cursor()

    print("Đang tạo các bảng CSDL chuẩn 3NF...")

    # Bảng Floors (Tầng)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS Floors (
        FloorID INTEGER PRIMARY KEY AUTOINCREMENT,
        FloorNumber INTEGER UNIQUE
    )''')

    # Bảng Rooms (Phòng)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS Rooms (
        RoomID INTEGER PRIMARY KEY AUTOINCREMENT,
        FloorID INTEGER,
        RoomNumber TEXT UNIQUE,
        Status TEXT DEFAULT 'Clean',
        FOREIGN KEY (FloorID) REFERENCES Floors (FloorID)
    )''')

    # Bảng SensorReadings (Lưu dữ liệu lịch sử)
    # Gom chung các chỉ số vào 1 bản ghi theo mốc thời gian để tối ưu tốc độ ghi dữ liệu lớn
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS SensorReadings (
        ReadingID INTEGER PRIMARY KEY AUTOINCREMENT,
        RoomNumber TEXT,
        Temperature REAL,
        Humidity REAL,
        Motion INTEGER,
        Smoke INTEGER,
        Timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )''')

    conn.commit()
    conn.close()
    print("[+] Khởi tạo Database thành công! File 'hotel_management.db' đã được tạo.")

if __name__ == '__main__':
    create_database()