import { NextRequest, NextResponse } from 'next/server';
import { createdQris } from '@/lib/atlantic';

export async function GET(request: NextRequest) {
  const headers = {
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
    'Access-Control-Allow-Headers':
      'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
  };

  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');
  const amount = searchParams.get('amount');
  const order_id = searchParams.get('order_id');

  if (key !== 'shenira6core') {
    return NextResponse.json(
      {
        success: false,
        message: 'Unauthorized: Invalid key parameter.',
      },
      { status: 401, headers }
    );
  }

  if (!amount || !order_id) {
    return NextResponse.json(
      {
        success: false,
        message: 'Missing required parameters: amount, order_id',
      },
      { status: 400, headers }
    );
  }

  const amountNum = parseInt(amount);
  const apiKey = process.env.ATLANTIC_API_KEY || '';

  try {
    console.log('[Create Payment] Creating Atlantic QRIS payment with order_id (reff_id):', order_id, 'amount:', amountNum)

    const atlanticResponse = await createdQris(amountNum, apiKey, order_id);

    if (!atlanticResponse) {
      return NextResponse.json(
        {
          success: false,
          message: 'Failed to create QRIS payment',
        },
        { status: 200, headers }
      );
    }

    console.log('[Create Payment] Atlantic response:', JSON.stringify(atlanticResponse))
    console.log('[Create Payment] Payment created with ID:', atlanticResponse.idtransaksi, 'Reff ID:', order_id)

    return NextResponse.json(
      {
        success: true,
        data: {
          payment: {
            payment_number: atlanticResponse.qr_string || atlanticResponse.imageqris,
            total_payment: atlanticResponse.nominal,
            expired_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
          },
          id: atlanticResponse.idtransaksi,
          reff_id: order_id,
          imageqris: atlanticResponse.imageqris,
          qr_string: atlanticResponse.qr_string,
        },
      },
      { status: 200, headers }
    );
  } catch (error: any) {
    const errorData = error.response?.data;
    console.error(
      '[Create Payment] Atlantic API Error:',
      JSON.stringify(errorData || error.message)
    );

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create payment',
        error: errorData || error.message,
      },
      { status: 200, headers }
    );
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
      'Access-Control-Allow-Headers':
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
    },
  });
}
