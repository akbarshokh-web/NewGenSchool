import Panel from '../../common/Panel';
import Sticker from '../../common/Sticker';

const firmware = `#include <WiFi.h>
#include <HTTPClient.h>
#include <math.h>

const char* WIFI_NAME = "WIFI_NOMI";
const char* WIFI_PASSWORD = "WIFI_PAROLI";
// Production backend manzili (lokal LAN sinovi uchun: http://192.168.1.20:5000/api/v1/iot/ingest)
const char* API_URL = "https://new-gen-school-bkend.vercel.app/api/v1/iot/ingest";
const char* DEVICE_ID = "ESP32-CAM-01";
// Bu kalit qurilma qo'shilganda panelda bir marta ko'rsatiladi.
const char* DEVICE_KEY = "PANELDAN_OLINGAN_QURILMA_KALITI";

void setup() {
  Serial.begin(115200);
  WiFi.begin(WIFI_NAME, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) delay(500);
  Serial.println(WiFi.localIP());
  // ESP32-S3-CAM kamera pinlari plata modeliga bog'liq.
  // Plata ishlab chiqaruvchisining camera_pins.h / CameraWebServer misolini ishlating.
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) { delay(3000); return; }

  // Ushbu qiymatlarni ulangan sensor kutubxonasidan oling.
  // Quyidagi misol raqamlar haqiqiy sensor o'lchovi o'rniga yuborilmasin.
  const float noiseDb = readNoiseSensorDb();
  const int co2Ppm = readCo2SensorPpm();
  const float temperatureC = readTemperatureSensorC();
  const int waterLeak = readWaterLeakSensor();
  if (!isfinite(noiseDb) || co2Ppm < 0 || !isfinite(temperatureC) || waterLeak < 0) {
    Serial.println("Fill in the real sensor functions before sending readings.");
    delay(5000);
    return;
  }

  HTTPClient http;
  http.begin(API_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("x-device-key", DEVICE_KEY);
  const String q = String((char)34);
  String body = "{" + q + "deviceId" + q + ":" + q + String(DEVICE_ID) + q +
    "," + q + "noiseDb" + q + ":" + String(noiseDb, 1) +
    "," + q + "co2Ppm" + q + ":" + String(co2Ppm) +
    "," + q + "temperatureC" + q + ":" + String(temperatureC, 1) +
    "," + q + "waterLeak" + q + ":" + String(waterLeak ? "true" : "false") + "}";
  int status = http.POST(body);
  Serial.printf("API status: %d\\n", status);
  http.end();
  delay(5000);
}

// TODO: quyidagi funksiyalarni sizdagi sensor modeli va pinlariga moslang.
float readNoiseSensorDb() { return NAN; }
int readCo2SensorPpm() { return -1; }
float readTemperatureSensorC() { return NAN; }
int readWaterLeakSensor() { return -1; }`;

export default function ESP32SetupGuide() {
  return <div className="space-y-5">
    <Panel title="ESP32-S3-CAM ni saytga ulash" sub="Avval qurilmani direktor ESP32 boshqaruv sahifasida ro‘yxatdan o‘tkazadi." sticker="O‘RNATISH YO‘RIQNOMASI" stickerTone="cyan">
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        <li><b>Maktab jamoasi</b> hisobi bilan ESP32 boshqaruv sahifasini oching. Istalgan staff qurilma qo'shishi mumkin; delete amalini faqat direktor bajaradi. ID, nom, joy va sinfni kiriting.</li>
        <li>Yaratilganda berilgan <b>device key</b> ni xavfsiz joyga nusxalang. U faqat bir marta ko‘rinadi; yo‘qolsa hozircha qurilmani o‘chirib, qaytadan yaratish kerak.</li>
        <li>Production backend uchun <code>https://new-gen-school-bkend.vercel.app/api/v1/iot/ingest</code> manzilidan foydalaning. Lokal backend bilan sinovda ESP32-S3-CAM va backend bir Wi-Fi/LAN tarmog‘ida bo‘lsin va kompyuterning LAN IP manzilini (masalan, <code>http://192.168.1.20:5000/api/v1/iot/ingest</code>) kiriting; qurilma kodida <code>localhost</code> ishlatmang.</li>
        <li>Arduino IDE’da ESP32-S3 plata paketini tanlab, Wi-Fi nomi/paroli, API URL, qurilma ID va kalitni kiriting. Sensor funksiyalarini o‘zingizning CO₂, harorat, shovqin va suv datchiklariga mos ulang.</li>
        <li>Serial Monitor da HTTP 201 chiqsa, o'lchov backend bazasiga yoziladi. Qurilma sahifasida holat va oxirgi signal ko'rinadi.</li>
      </ol>
    </Panel>
    <Panel title="Arduino firmware namunasi" sub="Sensor o‘qish funksiyalarini plata va sensorlaringizga moslab to‘ldiring." sticker="ARDUINO IDE" stickerTone="mint">
      <pre className="max-h-[30rem] overflow-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-emerald-200"><code>{firmware}</code></pre>
    </Panel>
    <Panel title="Muhim: kamera va sensorlar" sub="Hozirgi sayt camera video oqimini qabul qilmaydi." sticker="ANIQ CHEGARA" stickerTone="yellow">
      <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
        <p>ESP32-S3-CAM kamera moduli surat/video olishga xizmat qiladi; u o‘z-o‘zidan CO₂, harorat, shovqin yoki suvni o‘lchamaydi. Bu datchiklar kerak bo‘lsa alohida ulanadi va yuqoridagi o‘qish funksiyalariga mos kod yoziladi.</p>
        <p>Backend hozir sensor JSON ma'lumotini qabul qiladi, ammo kamera video oqimini qabul qilmaydi. Kamera tasvirini saytda ko'rsatish uchun alohida video uzatish xizmati kerak.</p>
        <p>Server internetga ochiq bo'lsa, HTTPS ishlating va qurilma kalitini ochiq firmware repozitoriyga joylamang. LAN dagi HTTP namunasi faqat ichki sinov uchun.</p>
      </div>
    </Panel>
    <p className="px-1 text-xs text-slate-500"><Sticker tone="yellow" size="sm">O'ZGARTIRING</Sticker> <code>API_URL</code>, Wi-Fi sozlamalari va device key ni o'z qiymatlaringizga almashtiring.</p>
  </div>;
}
