import type { BusinessHours, ShopHoliday, ShopOpenState } from '@types'

const DAY_ORDER: BusinessHours['day'][] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
const DAY_LABEL: Record<BusinessHours['day'], string> = {
  sun: 'Sun',
  mon: 'Mon',
  tue: 'Tue',
  wed: 'Wed',
  thu: 'Thu',
  fri: 'Fri',
  sat: 'Sat',
}
const DAY_FULL_LABEL: Record<BusinessHours['day'], string> = {
  sun: 'Sunday',
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
}

/** Haversine distance in kilometers between two lat/lng points. */
export function computeDistanceKm(
  from: { latitude: number; longitude: number },
  to: { latitude: number; longitude: number }
): number {
  const R = 6371
  const dLat = ((to.latitude - from.latitude) * Math.PI) / 180
  const dLon = ((to.longitude - from.longitude) * Math.PI) / 180
  const lat1 = (from.latitude * Math.PI) / 180
  const lat2 = (to.latitude * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/** Rough "pickup in ~N min" estimate from distance — refined once real traffic/prep data exists. */
export function estimateArrivalMinutes(distanceKm: number): number {
  const travelMinutes = (distanceKm / 20) * 60 // ~20 km/h effective urban speed
  const prepMinutes = 10
  return Math.max(10, Math.round(travelMinutes + prepMinutes))
}

function toMinutes(hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function formatTime(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

export function computeShopOpenState(
  businessHours: BusinessHours[],
  holidays: ShopHoliday[],
  now: Date = new Date()
): ShopOpenState {
  const todayIso = now.toISOString().slice(0, 10)
  const isHolidayToday = holidays.some((h) => h.date === todayIso)

  const dayKey = DAY_ORDER[now.getDay()]!
  const todayHours = businessHours.find((h) => h.day === dayKey)
  const nowMinutes = now.getHours() * 60 + now.getMinutes()

  if (!isHolidayToday && todayHours?.isOpen) {
    const openMin = toMinutes(todayHours.openTime)
    const closeMin = toMinutes(todayHours.closeTime)
    if (nowMinutes >= openMin && nowMinutes < closeMin) {
      return { isOpenNow: true, label: `Open until ${formatTime(todayHours.closeTime)}` }
    }
  }

  // Find the next open slot within the next 7 days (including later today).
  for (let offset = 0; offset < 7; offset++) {
    const dayIndex = (now.getDay() + offset) % 7
    const key = DAY_ORDER[dayIndex]!
    const hours = businessHours.find((h) => h.day === key)
    const date = new Date(now)
    date.setDate(now.getDate() + offset)
    const iso = date.toISOString().slice(0, 10)
    if (!hours?.isOpen || holidays.some((h) => h.date === iso)) continue
    if (offset === 0 && toMinutes(hours.openTime) <= nowMinutes) continue

    const label =
      offset === 0
        ? `Closed · Opens ${formatTime(hours.openTime)}`
        : `Closed · Opens ${formatTime(hours.openTime)} ${DAY_LABEL[key]}`
    return { isOpenNow: false, label }
  }

  return { isOpenNow: false, label: 'Closed' }
}

/** Full weekly schedule, ordered Mon–Sun, for the Shop Page "Business Hours" list. */
export function formatWeeklySchedule(businessHours: BusinessHours[]): { day: string; hours: string }[] {
  const orderedDays: BusinessHours['day'][] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
  return orderedDays.map((day) => {
    const entry = businessHours.find((h) => h.day === day)
    return {
      day: DAY_FULL_LABEL[day],
      hours: entry?.isOpen ? `${formatTime(entry.openTime)} – ${formatTime(entry.closeTime)}` : 'Closed',
    }
  })
}
