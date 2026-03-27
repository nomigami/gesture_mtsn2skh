import speech_recognition as sr
import cv2
import os
import time

recognizer = sr.Recognizer()

def generate_bisindo(text):
    print("Generate BISINDO dari:", text)

    for char in text:
        if char.isalpha():
            letter = char.upper()
            path = f"collectedimages/{letter}/1.jpg"

            if os.path.exists(path):
                img = cv2.imread(path)
                cv2.imshow("BISINDO", img)
                cv2.waitKey(800)  # durasi tampil
            else:
                print(f"Gambar {letter} tidak ditemukan")

    cv2.destroyAllWindows()


# ===== MAIN =====
with sr.Microphone() as source:
    print("🎤 Silakan bicara...")
    audio = recognizer.listen(source)

try:
    text = recognizer.recognize_google(audio, language="id-ID")
    print("Teks:", text)

    generate_bisindo(text)

except Exception as e:
    print("Error:", e)