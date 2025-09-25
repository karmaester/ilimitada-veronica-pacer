import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URL);

// Mock Hotmart-style API endpoints
export async function GET(request, { params }) {
  const path = params?.path || [];
  const endpoint = `/${path.join('/')}`;

  try {
    switch (endpoint) {
      case '/':
        return NextResponse.json({ 
          message: 'ILIMITADA Book API - Ready for transformation!',
          status: 'online',
          timestamp: new Date().toISOString()
        });

      case '/api/products':
        // Mock products endpoint
        return NextResponse.json({
          success: true,
          products: [
            {
              id: 'ilimitada-book',
              name: 'ILIMITADA - 7 Hábitos de Abundancia',
              author: 'Verónica Pacer',
              description: 'Un libro transformacional de crecimiento espiritual',
              packages: [
                {
                  id: 'essential',
                  name: 'Essential',
                  price: 19,
                  currency: 'USD',
                  features: ['PDF Digital', 'Acceso Inmediato']
                },
                {
                  id: 'premium', 
                  name: 'Premium',
                  price: 39,
                  currency: 'USD',
                  features: ['PDF Digital', 'Libro Físico Preventa', 'Envío Gratuito']
                },
                {
                  id: 'vip',
                  name: 'VIP Experience', 
                  price: 99,
                  currency: 'USD',
                  features: ['Todo lo anterior', 'Sesión Personal 60min', 'Material Exclusivo']
                }
              ]
            }
          ]
        });

      case '/api/orders':
        // Mock orders endpoint
        return NextResponse.json({
          success: true,
          orders: []
        });

      default:
        return NextResponse.json(
          { error: 'Endpoint not found' },
          { status: 404 }
        );
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request, { params }) {
  const path = params?.path || [];
  const endpoint = `/${path.join('/')}`;

  try {
    const body = await request.json();

    switch (endpoint) {
      case '/api/checkout/create':
        // Mock checkout creation
        const { package_id, customer_email, product_id = 'ilimitada-book' } = body;
        
        if (!package_id || !customer_email) {
          return NextResponse.json(
            { error: 'Missing required fields: package_id and customer_email' },
            { status: 400 }
          );
        }

        // Simulate order creation
        const orderId = `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        // In a real implementation, you would:
        // 1. Create order in database
        // 2. Generate Hotmart checkout URL
        // 3. Return checkout session details

        return NextResponse.json({
          success: true,
          order_id: orderId,
          package_id,
          customer_email,
          status: 'created',
          checkout_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/mock?order=${orderId}&package=${package_id}&email=${customer_email}`,
          message: 'Mock checkout created successfully'
        });

      case '/api/orders':
        // Mock order creation
        return NextResponse.json({
          success: true,
          order: {
            id: `ORDER_${Date.now()}`,
            status: 'completed',
            created_at: new Date().toISOString()
          }
        });

      case '/api/webhooks/hotmart':
        // Mock webhook handler
        const signature = request.headers.get('x-hotmart-signature');
        
        // In real implementation, verify signature here
        console.log('Mock webhook received:', body);
        
        return NextResponse.json({
          received: true,
          processed: true,
          timestamp: new Date().toISOString()
        });

      default:
        return NextResponse.json(
          { error: 'Endpoint not found' },
          { status: 404 }
        );
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function PUT(request, { params }) {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  );
}

export async function DELETE(request, { params }) {
  return NextResponse.json(
    { error: 'Method not implemented' },
    { status: 501 }
  );
}