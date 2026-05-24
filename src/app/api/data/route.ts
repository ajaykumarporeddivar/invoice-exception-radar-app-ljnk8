import { MOCK_INTAKE, MOCK_DASHBOARD, MOCK_REPORTS, STATS } from '@/lib/data';

// Define CORS headers for all responses
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function GET(): Promise<Response> {
  // Assuming MOCK_DASHBOARD, MOCK_REPORTS, and STATS are correctly exported from '@/lib/data'
  // as per the project specification, even if the provided src/lib/data.ts snippet was truncated.
  const allRecords = [
    ...MOCK_INTAKE,
    ...MOCK_DASHBOARD,
    ...MOCK_REPORTS,
  ];

  const responseData = {
    ok: true,
    data: {
      intake: MOCK_INTAKE,
      dashboard: MOCK_DASHBOARD,
      reports: MOCK_REPORTS,
      stats: STATS,
    },
    total: allRecords.length,
  };

  return new Response(JSON.stringify(responseData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json();
    return new Response(JSON.stringify({
      ok: true,
      message: 'Demo mode — data not persisted',
      received: body,
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({
      ok: false,
      message: 'Invalid JSON body provided',
      error: (error as Error).message,
    }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
      },
    });
  }
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}