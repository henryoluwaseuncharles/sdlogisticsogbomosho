export function getStoreStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const time = hours + minutes / 60;

  // Sunday: 10am-8pm, Mon-Sat: 8am-8pm
  const openTime = day === 0 ? 10 : 8;
  const closeTime = 20; // 8pm

  const isOpen = time >= openTime && time < closeTime;

  if (!isOpen) {
    const nextOpen = day === 6 ? "Sunday 10:00 AM" : `${openTime}:00 AM`;
    return { isOpen: false, label: `Closed · Opens ${nextOpen}` };
  }

  return { isOpen: true, label: "Open now" };
}
