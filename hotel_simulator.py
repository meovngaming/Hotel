import paho.mqtt.client as mqtt
import time
import random
import json

MQTT_BROKER = "dailoc.cloud.shiftr.io"
MQTT_PORT = 1883
MQTT_USER = "dailoc"
MQTT_PASS = "tBbVI94M5gQ2Ihv7"

client = mqtt.Client()
client.username_pw_set(MQTT_USER, MQTT_PASS)
client.connect(MQTT_BROKER, MQTT_PORT, 60)

print("[*] Chế độ TURBO: Bắn dữ liệu liên tục cho 200 phòng...")

try:
    while True:
        for floor in range(1, 11):
            for room_index in range(1, 21):
                room_num = f"{floor}{room_index:02d}"
                topic = f"hotel/floor{floor}/room{room_num}/sensors"
                
                payload = {
                    "temperature": round(random.uniform(19.0, 28.0), 1),
                    "humidity": round(random.uniform(45.0, 75.0), 1),
                    "motion": random.choice([0, 1]),
                    "smoke": random.randint(15, 45)
                }
                
                client.publish(topic, json.dumps(payload))
                
                # ÉP TỐC ĐỘ: Nghỉ siêu ngắn chỉ 0.005 giây để bắn vèo vèo
                time.sleep(0.005) 
                
        print("--- Đã cập nhật xong 200 phòng. Quét vòng mới ngay lập tức! ---  ")
        # Nghỉ giữa các vòng chỉ 1 giây thay vì 3 giây
        time.sleep(1) 
except KeyboardInterrupt:
    print("\n[-] Simulator đã dừng.")
    client.disconnect()