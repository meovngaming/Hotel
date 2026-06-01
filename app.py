from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import paho.mqtt.client as mqtt
import os
import random
import json

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'hotel_data.db')

MQTT_BROKER = "dailoc.cloud.shiftr.io"
MQTT_PORT = 1883
MQTT_USER = "dailoc"
MQTT_PASS = "tBbVI94M5gQ2Ihv7"

mqtt_client = mqtt.Client()
mqtt_client.username_pw_set(MQTT_USER, MQTT_PASS)

# ========================================================
# 1. LOGIC MQTT: THU THẬP SENSOR TỰ ĐỘNG (THAY THẾ mqtt_to_db.py)
# ========================================================
def on_connect(client, userdata, flags, rc):
    print("[+] Đã kết nối MQTT Broker. Đang lắng nghe dữ liệu Sensor...")
    # Lắng nghe tất cả các phòng. VD: hotel/floor1/room101/sensors
    client.subscribe("hotel/+/+/sensors") 

def on_message(client, userdata, msg):
    try:
        # Tách topic để lấy số phòng. VD: "hotel/floor1/room101/sensors" -> lấy "room101"
        topic_parts = msg.topic.split('/')
        if len(topic_parts) >= 3:
            room_str = topic_parts[2]
            room_number = room_str.replace('room', '')
            
            # Đọc dữ liệu JSON từ Simulator gửi lên
            payload = json.loads(msg.payload.decode('utf-8'))
            
            # Lưu trực tiếp vào Database
            conn = sqlite3.connect(DB_PATH)
            c = conn.cursor()
            c.execute('''
                INSERT INTO SensorReadings (RoomNumber, Temperature, Humidity, Motion, Smoke) 
                VALUES (?, ?, ?, ?, ?)
            ''', (
                room_number, 
                payload.get('temperature', 0), 
                payload.get('humidity', 0), 
                payload.get('motion', 0), 
                payload.get('smoke', 0)
            ))
            conn.commit()
            conn.close()
    except Exception as e:
        # Bỏ qua nếu có tin nhắn rác không đúng chuẩn JSON để server không bị sập
        pass 

# Gắn sự kiện MQTT
mqtt_client.on_connect = on_connect
mqtt_client.on_message = on_message

def connect_mqtt():
    try:
        mqtt_client.connect(MQTT_BROKER, MQTT_PORT, 60)
        # Chạy vòng lặp MQTT ngầm (Non-blocking) để không làm treo Flask
        mqtt_client.loop_start() 
    except Exception as e: 
        print(f"[-] Lỗi kết nối MQTT: {e}")

# ========================================================
# 2. KHỞI TẠO DATABASE
# ========================================================
def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS SensorReadings (id INTEGER PRIMARY KEY AUTOINCREMENT, RoomNumber TEXT, Temperature REAL, Humidity REAL, Motion INTEGER, Smoke INTEGER, Timestamp DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    c.execute('''CREATE TABLE IF NOT EXISTS RoomConfigs (room_number TEXT PRIMARY KEY, price INTEGER, reservation_status TEXT, room_status TEXT, return_status TEXT, fo_status TEXT, room_class TEXT, room_capacity TEXT, bed_type TEXT, amenities TEXT, main_image TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS Bookings (order_id TEXT PRIMARY KEY, guest_name TEXT, id_passport TEXT, email TEXT, phone TEXT, room_type TEXT, room_number TEXT, check_in TEXT, check_out TEXT, guests TEXT, status TEXT, total REAL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    c.execute('''CREATE TABLE IF NOT EXISTS BookingServices (id INTEGER PRIMARY KEY AUTOINCREMENT, order_id TEXT, service_name TEXT, price REAL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    c.execute('''CREATE TABLE IF NOT EXISTS Users (username TEXT PRIMARY KEY, password TEXT, full_name TEXT)''')
    c.execute("INSERT OR IGNORE INTO Users (username, password, full_name) VALUES ('admin', '123456', 'Admin System')")
    conn.commit()
    conn.close()

init_db()
connect_mqtt()

# ========================================================
# 3. API AUTH (LOGIN / REGISTER)
# ========================================================
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("SELECT full_name FROM Users WHERE username=? AND password=?", (data.get('username'), data.get('password')))
    user = c.fetchone()
    conn.close()
    if user: return jsonify({"status": "success", "full_name": user[0]})
    return jsonify({"status": "error", "message": "Sai tài khoản hoặc mật khẩu!"})

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    try:
        c.execute("INSERT INTO Users (username, password, full_name) VALUES (?, ?, ?)", (data.get('username'), data.get('password'), data.get('full_name')))
        conn.commit()
        conn.close()
        return jsonify({"status": "success"})
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"status": "error", "message": "Tên đăng nhập này đã tồn tại!"})

# ========================================================
# 4. API FLASK CŨ GIỮ NGUYÊN (SENSORS, ROOMS, BOOKINGS...)
# ========================================================
@app.route('/api/sensors/latest', methods=['GET'])
def get_latest_sensors():
    try:
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''SELECT RoomNumber, Temperature, Humidity, Motion, Smoke FROM SensorReadings WHERE id IN (SELECT MAX(id) FROM SensorReadings GROUP BY RoomNumber)''')
        rows = c.fetchall()
        conn.close()
        return jsonify({"status": "success", "data": [{"RoomNumber": r[0], "Temperature": r[1], "Humidity": r[2], "Motion": r[3], "Smoke": r[4]} for r in rows]})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/control', methods=['POST'])
def control_device():
    try:
        data = request.json
        topic = f"hotel/floor{data.get('floor')}/room{data.get('room')}/actuators/{data.get('device')}/cmd"
        mqtt_client.publish(topic, data.get('command'))
        return jsonify({"status": "success"})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/rooms/configs', methods=['GET'])
def get_room_configs():
    try:
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute("SELECT room_number, price, reservation_status, room_status, return_status, fo_status, room_class, room_capacity, bed_type, amenities, main_image FROM RoomConfigs")
        rows = c.fetchall()
        conn.close()
        configs = {r[0]: {"price": r[1], "reservationStatus": r[2], "roomStatus": r[3], "returnStatus": r[4], "foStatus": r[5], "roomClass": r[6], "roomCapacity": r[7], "bedType": r[8], "amenities": json.loads(r[9]) if r[9] else [], "img": r[10]} for r in rows}
        return jsonify({"status": "success", "data": configs})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/rooms/update_config', methods=['POST'])
def update_room_config():
    try:
        data = request.json
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''REPLACE INTO RoomConfigs (room_number, price, reservation_status, room_status, return_status, fo_status, room_class, room_capacity, bed_type, amenities, main_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''', (data.get('room_number'), data.get('price'), data.get('reservation_status'), data.get('room_status'), data.get('return_status'), data.get('fo_status'), data.get('room_class'), data.get('room_capacity'), data.get('bed_type'), json.dumps(data.get('amenities', [])), data.get('main_image')))
        conn.commit()
        conn.close()
        return jsonify({"status": "success"})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    try:
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute("SELECT * FROM Bookings ORDER BY created_at DESC")
        bookings = c.fetchall()
        c.execute("SELECT order_id, service_name, price FROM BookingServices")
        services = c.fetchall()
        conn.close()
        services_dict = {}
        for s in services:
            oid, sname, sprice = s
            if oid not in services_dict: services_dict[oid] = []
            services_dict[oid].append({"name": sname, "price": sprice})
        data = []
        for r in bookings:
            oid = r[0]
            svcs = services_dict.get(oid, [])
            data.append({
                "order_id": oid, "guest_name": r[1], "id_passport": r[2], "email": r[3], "phone": r[4],
                "room_type": r[5], "room_number": r[6], "check_in": r[7], "check_out": r[8],
                "guests": r[9], "status": r[10], "total": r[11],
                "services": svcs, "services_total": sum(item['price'] for item in svcs)
            })
        return jsonify({"status": "success", "data": data})
    except Exception as e: return jsonify({"status": "error", "message": str(e)})

@app.route('/api/bookings/add', methods=['POST'])
def add_booking():
    try:
        data = request.json
        order_id = str(random.randint(5550000, 5559999))
        room_num = data.get('room_number')
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''INSERT INTO Bookings (order_id, guest_name, id_passport, email, phone, room_type, room_number, check_in, check_out, guests, status, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''', (order_id, data.get('guest_name'), data.get('id_passport'), data.get('email'), data.get('phone'), data.get('room_type'), room_num, data.get('check_in'), data.get('check_out'), data.get('guests'), "In house", data.get('total')))
        c.execute("UPDATE RoomConfigs SET reservation_status = 'Reserved' WHERE room_number = ?", (room_num,))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "order_id": order_id})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/bookings/checkout', methods=['POST'])
def checkout_booking():
    try:
        data = request.json
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute("UPDATE Bookings SET status = 'Departed' WHERE order_id = ?", (data.get('order_id'),))
        c.execute("UPDATE RoomConfigs SET reservation_status = 'Not Reserved', room_status = 'Dirty', fo_status = 'Vacant' WHERE room_number = ?", (data.get('room_number'),))
        conn.commit()
        conn.close()
        return jsonify({"status": "success"})
    except Exception as e: return jsonify({"status": "error"})

@app.route('/api/services/add', methods=['POST'])
def add_service():
    try:
        data = request.json
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute("INSERT INTO BookingServices (order_id, service_name, price) VALUES (?, ?, ?)", (data.get('order_id'), data.get('service_name'), data.get('price')))
        conn.commit()
        conn.close()
        return jsonify({"status": "success"})
    except Exception as e: return jsonify({"status": "error"})

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)