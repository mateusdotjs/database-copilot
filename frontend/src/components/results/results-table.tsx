import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { type PaginationState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'

import { buildColumns, type ResultRow } from './columns'
import { DataTable } from './data-table'

export type ResultPage = {
  columns: string[]
  rows: ResultRow[]
  pagination: {
    page: number
    pageSize: number
    hasNextPage: boolean
  }
}

async function fetchResults(page: number, pageSize: number) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  })
  const response = await fetch(`/results?${params}`)

  if (!response.ok) {
    throw new Error('Não foi possível carregar a página.')
  }

  return (await response.json()) as ResultPage
}

type ResultsTableProps = {
  initial: ResultPage
  queryKey: number
}

export function ResultsTable({ initial, queryKey }: ResultsTableProps) {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initial.pagination.pageSize,
  })
  const { pageIndex, pageSize } = pagination

  const query = useQuery({
    queryKey: ['results', queryKey, pageIndex, pageSize],
    queryFn: () => fetchResults(pageIndex + 1, pageSize),
    enabled: pageIndex > 0,
    placeholderData: keepPreviousData,
  })

  const current = pageIndex === 0 ? initial : (query.data ?? initial)
  const columns = useMemo(
    () => buildColumns(current.columns),
    [current.columns],
  )
  const pageCount = current.pagination.hasNextPage
    ? pageIndex + 2
    : pageIndex + 1

  return (
    <>
      <DataTable
        columns={columns}
        data={current.rows}
        pagination={pagination}
        pageCount={pageCount}
        onPaginationChange={setPagination}
        isFetching={query.isFetching}
      />
      {query.isError && (
        <p className="text-sm text-neutral-600" role="alert">
          Não foi possível carregar a página.
        </p>
      )}
    </>
  )
}
