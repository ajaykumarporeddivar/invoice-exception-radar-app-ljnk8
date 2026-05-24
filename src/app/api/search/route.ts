import { MOCK_INTAKE, MOCK_DASHBOARD, MOCK_REPORTS } from '@/lib/data';
import { IntakeRecord, DashboardRecord, ReportsRecord } from '@/lib/types';

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';
  const typeParam = searchParams.get('type'); // optional type filter

  // Combine all mock data sources for searching
  // Assuming MOCK_DASHBOARD and MOCK_REPORTS are correctly exported from '@/lib/data'
  const allRecords: (IntakeRecord | DashboardRecord | ReportsRecord)[] = [
    ...MOCK_INTAKE,
    ...MOCK_DASHBOARD,
    ...MOCK_REPORTS,
  ];

  let filteredRecords: (IntakeRecord | DashboardRecord | ReportsRecord)[] = [];

  if (typeParam) {
    const lowerType = typeParam.toLowerCase();
    switch (lowerType) {
      case 'intake':
        filteredRecords = MOCK_INTAKE;
        break;
      case 'dashboard':
        filteredRecords = MOCK_DASHBOARD;
        break;
      case 'reports':
        filteredRecords = MOCK_REPORTS;
        break;
      default:
        filteredRecords = allRecords; // If type is invalid, search all
    }
  } else {
    filteredRecords = allRecords;
  }

  let results: (IntakeRecord | DashboardRecord | ReportsRecord)[] = [];

  if (query) {
    const lowerQuery = query.toLowerCase();
    results = filteredRecords.filter(item =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.owner.toLowerCase().includes(lowerQuery) ||
      item.notes.toLowerCase().includes(lowerQuery)
    );
  } else {
    // If q is empty: return first 5 items from the filtered set (or all records if no type filter)
    results = filteredRecords.slice(0, 5);
  }

  // Max 20 results
  results = results.slice(0, 20);

  return Response.json({
    ok: true,
    data: {
      results: results,
      total: results.length,
      query: query || null,
    },
  });
}