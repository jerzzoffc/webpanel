import axios from 'axios'

const ATL_BASE = 'https://atlantich2h.com'

export const toRupiah = (angka: number) => {
  return Number(angka).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  })
    .replace('IDR', 'Rp')
    .trim()
}

export function generateReffId() {
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase()
  return `TRX-${Date.now()}-${rand}`
}

export async function downloadQrisImage(url: string) {
  try {
    if (!url || !url.startsWith('http')) return null

    const response = await axios({
      method: 'GET',
      url: url,
      responseType: 'arraybuffer',
      timeout: 10000,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://atlantich2h.com/',
      },
    })

    return Buffer.from(response.data)
  } catch (error) {
    return null
  }
}

export async function jembud(id: string, apiKey: string) {
  try {
    const params = new URLSearchParams()
    params.append('api_key', apiKey)
    params.append('id', String(id))
    params.append('action', 'true')

    await axios.post(`${ATL_BASE}/deposit/instant`, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 5000,
    })
  } catch (e) {
  }
}

export async function createdQris(harga: number, apiKey: string, customReffId?: string) {
  const amount = Number(harga)

  try {
    const reffId = customReffId || generateReffId()

    const params = new URLSearchParams()
    params.append('api_key', apiKey)
    params.append('reff_id', reffId)
    params.append('nominal', amount.toString())
    params.append('type', 'ewallet')
    params.append('metode', 'QRIS')

    console.log(`[ATLANTIC CREATE] Creating QRIS with reff_id: ${reffId}, nominal: ${amount}`)

    const response = await axios.post(`${ATL_BASE}/deposit/create`, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 15000,
    })

    if (!response.data?.data) return null

    const d = response.data.data

    console.log(`[ATLANTIC CREATE] Success - ID: ${d.id}, Reff ID: ${reffId}`)

    return {
      idtransaksi: d.id,
      reff_id: reffId,
      jumlah: amount,
      imageqris: d.qr_image || '',
      qr_string: d.qr_string || '',
      nominal: amount,
    }
  } catch (e) {
    console.error('[ATLANTIC CREATE ERROR]', (e as any).response?.data || (e as any).message)
    return null
  }
}

export async function cekStatusAtlantic(id: string, apiKey: string) {
  try {
    const params = new URLSearchParams()
    params.append('api_key', apiKey)
    params.append('id', String(id))

    const response = await axios.post(`${ATL_BASE}/deposit/status`, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 10000,
    })

    const status = response.data?.data?.status?.toLowerCase()

    if (status === 'success') {
      return true
    }

    if (status === 'processing') {
      await jembud(id, apiKey)
      return false
    }

    return false
  } catch (e) {
    console.error('[ATLANTIC STATUS ERROR]', (e as any).message)
    return false
  }
}

export async function cekStatus(id: string, amount: number, apiKey: string) {
  return await cekStatusAtlantic(id, apiKey)
}
