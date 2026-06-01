import paho.mqtt.client as mqtt
import sqlite3
import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'hotel_data.db')

MQTT_BROKER = "dailoc.cloud.shiftr.io"
MQTT_PORT = 1883
MQTT_USER = "dailoc"
MQTT_PASS = "tBbVI94M5gQ2Ihv7" # Đã cập nhật mật khẩu chuẩn

def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("[+] Đã kết nối Shiftr.io thành công bằng mật khẩu mới!")
        client.subscribe("hotel/+/+/sensors")
        print("[*] Đang chờ hứng dữ liệu Realtime...")
    else:
        print(f"[-] Lỗi xác thực MQTT, kiểm tra lại tài khoản. Mã lỗi: {rc}")

def on_message(client, userdata, msg):
    try:
        topic = msg.topic
        payload = json.loads(msg.payload.decode('utf-8'))
        room_num = topic.split('/')[2]
        
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''INSERT INTO SensorReadings 
                     (RoomNumber, Temperature, Humidity, Motion, Smoke) 
                     VALUES (?, ?, ?, ?, ?)''', 
                  (room_num, payload['temperature'], payload['humidity'], payload['motion'], payload['smoke']))
        conn.commit()
        conn.close()
        print(f"[✓] Nhận Realtime: {room_num} -> {payload['temperature']}°C")
    except Exception as e:
        pass

client = mqtt.Client()
client.username_pw_set(MQTT_USER, MQTT_PASS)
client.on_connect = on_connect
client.on_message = on_message

client.connect(MQTT_BROKER, MQTT_PORT, 60)
client.loop_forever()