import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const webhookDataStore: Map<string, any> = new Map();

setInterval(() => {
  const now = Date.now();
  for (const [key, value] of webhookDataStore.entries()) {
    if (now - value.receivedAt > 24 * 60 * 60 * 1000) {
      webhookDataStore.delete(key);
      console.log('[Atlantic Webhook] Cleaned up old entry:', key);
    }
  }
}, 60 * 60 * 1000);

export function getWebhookData(id: string) {
  const data = webhookDataStore.get(id);
  if (data) {
    console.log('[Atlantic Webhook] Retrieved data for id:', id);
  }
  return data;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log('[Atlantic Webhook] Received webhook payload:', JSON.stringify(body));

    const signature = request.headers.get('x-atl-signature');
    const username = process.env.ATLANTIC_USERNAME;
    
    if (username && signature) {
      const expectedSignature = crypto.createHash('md5').update(username).digest('hex');
      if (signature !== expectedSignature) {
        console.warn('[Atlantic Webhook] Invalid signature. Expected:', expectedSignature, 'Got:', signature);
        return NextResponse.json(
          { success: false, message: 'Invalid signature' },
          { status: 401 }
        );
      }
      console.log('[Atlantic Webhook] Signature validation passed');
    }

    const event = body.event;
    const envelopeStatus = body.status;
    const data = body.data || {};

    if (!event || !data) {
      console.warn('[Atlantic Webhook] Missing required fields - event or data');
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const atlanticId = data.id;
    const reffId = data.reff_id;
    const metode = data.metode;
    const nominal = data.nominal;
    const fee = data.fee;
    const dataStatus = data.status;
    const createdAt = data.created_at;

    if (!atlanticId || !reffId) {
      console.warn('[Atlantic Webhook] Missing id or reff_id in data');
      return NextResponse.json(
        { success: false, message: 'Missing required data fields' },
        { status: 400 }
      );
    }

    console.log('[Atlantic Webhook] Processing deposit - Event:', event, 'Reff ID:', reffId, 'Atlantic ID:', atlanticId, 'Status:', dataStatus);

    const mappedStatus = dataStatus === 'success' ? 'success' : dataStatus === 'processing' ? 'processing' : 'failed';

    const webhookData = {
      event: event,
      status: mappedStatus,
      data: {
        id: atlanticId,
        reff_id: reffId,
        metode: metode,
        nominal: nominal,
        fee: fee,
        status: dataStatus,
        created_at: createdAt,
      },
      receivedAt: Date.now(),
    };

    webhookDataStore.set(reffId, webhookData);
    console.log('[Atlantic Webhook] Stored webhook data for reff_id:', reffId, 'Status:', mappedStatus);

    return NextResponse.json(
      { success: true, message: 'Webhook received and processed' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('[Atlantic Webhook] Error processing webhook:', error.message);
    return NextResponse.json(
      { success: false, message: 'Error processing webhook' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json(
    { message: 'Atlantic Webhook endpoint - POST requests only' },
    { status: 405 }
  );
}
