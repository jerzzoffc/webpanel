import { NextRequest, NextResponse } from 'next/server';
import { cekStatus } from '@/lib/atlantic';
import { getWebhookData } from '../webhook/atlantic/route';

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
  const id = searchParams.get('id');

  if (key !== 'shenira6core') {
    console.warn('[Check Status] Unauthorized access attempt with key:', key);
    return NextResponse.json(
      {
        success: false,
        paid: false,
        message: 'Unauthorized: Invalid key parameter.',
      },
      { status: 401, headers }
    );
  }

  if (!amount || !id) {
    return NextResponse.json(
      {
        success: false,
        paid: false,
        message: 'Missing required parameters: amount, id',
      },
      { status: 400, headers }
    );
  }

  const amountNum = parseInt(amount);
  const apiKey = process.env.ATLANTIC_API_KEY || '';

  try {
    console.log('[Check Status] Checking Atlantic payment status for id:', id);

    const webhookData = getWebhookData(id);
    
    if (webhookData) {
      console.log('[Check Status] Found transaction in Atlantic webhook log - ID:', id);
      console.log('[Check Status] Webhook data:', JSON.stringify(webhookData));
      
      const isPaid = webhookData.status === 'success';
      
      console.log('[Check Status] Webhook-based check - Paid:', isPaid, ', Status:', webhookData.status);

      return NextResponse.json(
        {
          success: isPaid,
          paid: isPaid,
          found: true,
          message: isPaid
            ? 'Payment confirmed successfully'
            : 'Payment pending - silahkan tunggu konfirmasi',
          event: webhookData.event,
          status: webhookData.status,
          data: {
            id: webhookData.data.id,
            reff_id: webhookData.data.reff_id,
            metode: webhookData.data.metode,
            nominal: webhookData.data.nominal,
            fee: webhookData.data.fee,
            status: webhookData.data.status,
            created_at: webhookData.data.created_at,
          },
        },
        { status: 200, headers }
      );
    }

    console.log('[Check Status] Transaction not in Atlantic webhook store, calling Atlantic API for id:', id);

    const isPaid = await cekStatus(id, amountNum, apiKey);

    console.log('[Check Status] Atlantic API status check result - Paid:', isPaid);

    return NextResponse.json(
      {
        success: isPaid,
        paid: isPaid,
        found: true,
        message: isPaid
          ? 'Payment confirmed successfully'
          : 'Payment pending - silahkan tunggu konfirmasi',
        data: {
          id: id,
          nominal: amountNum,
          status: isPaid ? 'success' : 'processing',
        },
      },
      { status: 200, headers }
    );
  } catch (error: any) {
    const errorData = error.response?.data;

    console.error('[Check Status] Error:', JSON.stringify(errorData || error.message));

    return NextResponse.json(
      {
        success: false,
        paid: false,
        found: false,
        message: 'Failed to check payment status',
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
