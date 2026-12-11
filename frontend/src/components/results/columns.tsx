import { createColumnHelper } from '@tanstack/react-table'

import { type DataTableFeatures } from './data-table-features'

export type ResultRow = Record<string, unknown>

const columnHelper = createColumnHelper<DataTableFeatures, ResultRow>()

function formatCell(value: unknown) {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

export function buildColumns(names: string[]) {
  return columnHelper.columns(
    names.map((name) =>
      columnHelper.accessor((row) => row[name], {
        id: name,
        header: name,
        cell: ({ getValue }) => formatCell(getValue()),
      }),
    ),
  )
}
