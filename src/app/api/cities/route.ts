import { NextResponse } from 'next/server';
import { getAllCities, getCityBySlug, searchCities } from '@/lib/cities';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const slug = searchParams.get('slug');
  const query = searchParams.get('q');

  try {
    switch (action) {
      case 'getAll':
        const cities = getAllCities();
        return NextResponse.json({
          success: true,
          data: cities,
          count: cities.length
        });

      case 'getBySlug':
        if (!slug) {
          return NextResponse.json(
            { success: false, error: 'Slug parameter is required' },
            { status: 400 }
          );
        }

        const city = getCityBySlug(slug);
        if (!city) {
          return NextResponse.json(
            { success: false, error: 'City not found' },
            { status: 404 }
          );
        }

        return NextResponse.json({
          success: true,
          data: city
        });

      case 'search':
        if (!query) {
          return NextResponse.json(
            { success: false, error: 'Query parameter is required' },
            { status: 400 }
          );
        }

        const searchResults = searchCities(query);
        return NextResponse.json({
          success: true,
          data: searchResults,
          count: searchResults.length,
          query
        });

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action parameter' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}