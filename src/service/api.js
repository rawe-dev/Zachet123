export async function getRecordCards() {
  try {
    const res = await fetch("/data/Records.json");
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();
    
    // Получаем записи из localStorage, если они есть
    const localRecords = JSON.parse(localStorage.getItem('records') || '[]');
    
    // Объединяем записи из JSON и localStorage
    return [...data, ...localRecords];
  } catch (err) {
    console.error("ошибка загрузки json", err);
    // Если ошибка загрузки, возвращаем записи из localStorage
    const localRecords = JSON.parse(localStorage.getItem('records') || '[]');
    return localRecords;
  }
}