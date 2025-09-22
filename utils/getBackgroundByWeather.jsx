export default function getBackgroundByWeather(id) {
  if (id === 800) return "linear-gradient(to bottom, #4facfe, #00f2fe)"; // مشمس
  if (id >= 200 && id < 300) return "linear-gradient(to bottom, #232526, #414345)"; // عاصف
  if (id >= 300 && id < 600) return "linear-gradient(to bottom, #667db6, #0082c8)"; // ممطر
  if (id >= 600 && id < 700) return "linear-gradient(to bottom, #e0eafc, #cfdef3)"; // ثلج
  if (id >= 700 && id < 800) return "linear-gradient(to bottom, #757f9a, #d7dde8)"; // ضباب
  if (id > 800) return "linear-gradient(to bottom, #83a4d4, #b6fbff)"; // غائم
  return "linear-gradient(to bottom, #bdc3c7, #2c3e50)"; // افتراضي
}
