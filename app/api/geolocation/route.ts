import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1'

    const ipAddress = ip.split(',')[0].trim()

    // Get geolocation from IP using ipapi.co (free service)
    const geoResponse = await fetch(`https://ipapi.co/${ipAddress}/json/`)
    const geoData = await geoResponse.json()

    return NextResponse.json({
      success: true,
      data: {
        ip: ipAddress,
        latitude: geoData.latitude,
        longitude: geoData.longitude,
        city: geoData.city,
        region: geoData.region,
        country: geoData.country_name,
        postal: geoData.postal,
        timezone: geoData.timezone,
        address: `${geoData.city}, ${geoData.region}, ${geoData.country_name}`,
      },
    })
  } catch (error) {
    console.error('Geolocation error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to get geolocation',
    })
  }
}
