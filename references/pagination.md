# Pagination

This document explains how pagination works in the application, specifically for listing todos.

## Overview

Pagination allows clients to retrieve data in smaller chunks rather than loading everything at once. This improves performance and user experience.

## Pagination Parameters

Two query parameters control pagination:

- **page**: The page number to retrieve (starts at 1)
- **limit**: Number of items per page (default: 10, max: 100)

### Example Request

```
GET /todos?page=2&limit=20
```

This requests page 2 with 20 items per page.

## How Pagination Works

### Step 1: Parse Parameters

Extract `page` and `limit` from query string:
- Default values: page = 1, limit = 10
- Validate: page >= 1, limit between 1-100

### Step 2: Calculate Skip Value

To get the correct page, we need to skip previous items:

```
skip = (page - 1) × limit
```

**Example:**
- Page 1, limit 10: skip = 0 (show items 1-10)
- Page 2, limit 10: skip = 10 (show items 11-20)
- Page 3, limit 20: skip = 40 (show items 41-60)

### Step 3: Database Query

Execute two queries in parallel:

1. **Count total items**: Get total number of matching records
2. **Fetch paginated data**: 
   - Filter by user (for todos)
   - Sort by creation date (newest first)
   - Skip the calculated number
   - Limit to requested amount

```
Query Flow:
Build Filter → Count Total → Fetch Data (skip + limit) → Calculate Total Pages
```

### Step 4: Calculate Total Pages

```
totalPages = ceil(total / limit)
```

**Example:**
- Total items: 47
- Limit: 10
- Total pages: ceil(47/10) = 5

## Response Structure

The paginated response includes:

```json
{
  "success": true,
  "data": [...],           // Array of items for current page
  "pagination": {
    "total": 47,           // Total number of items
    "page": 2,             // Current page number
    "limit": 10,           // Items per page
    "totalPages": 5        // Total number of pages
  }
}
```

## Example Scenarios

### Scenario 1: First Page

Request: `GET /todos?page=1&limit=10`

- Skip: 0
- Returns: Items 1-10
- If total = 47, totalPages = 5

### Scenario 2: Middle Page

Request: `GET /todos?page=3&limit=10`

- Skip: 20
- Returns: Items 21-30
- If total = 47, totalPages = 5

### Scenario 3: Last Page

Request: `GET /todos?page=5&limit=10`

- Skip: 40
- Returns: Items 41-47 (only 7 items)
- If total = 47, totalPages = 5

## Benefits

1. **Performance**: Only loads needed data, not entire dataset
2. **Memory efficient**: Reduces server and client memory usage
3. **User experience**: Faster page loads, especially with large datasets
4. **Scalability**: Works well even with thousands of records

## Implementation Notes

- Queries run in parallel (count and fetch) for better performance
- Database indexes on `userId` and `createdAt` optimize queries
- Validation ensures page >= 1 and limit is reasonable (1-100)
