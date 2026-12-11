import { AlertCircle, LoaderCircle } from 'lucide-react'
import Button from './Button.jsx'

export default function DataTable({
  columns,
  rows = [],
  rowKey = 'id',
  onRowClick,
  loading = false,
  error = null,
  onRetry,
  emptyMessage = 'Nenhum registro encontrado.',
}) {
  const safeColumns = Array.isArray(columns) ? columns : []
  const safeRows = Array.isArray(rows) ? rows : []

  if (loading) {
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-muted" role="status">
        <LoaderCircle className="h-7 w-7 animate-spin text-primary" aria-hidden="true" />
        <span>Carregando dados...</span>
      </div>
    )
  }
  if (error) {
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-center" role="alert">
        <AlertCircle className="h-7 w-7 text-red-600" aria-hidden="true" />
        <p className="text-sm text-muted">{error.message || 'Não foi possível carregar os dados.'}</p>
        {onRetry && <Button variant="secondary" onClick={onRetry}>Tentar novamente</Button>}
      </div>
    )
  }
  if (safeRows.length === 0) {
    return (
      <div className="flex min-h-56 items-center justify-center px-6 text-center text-sm text-muted">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-page/70">
            {safeColumns.map((column) => (
              <th
                key={column.header}
                scope="col"
                className={`px-5 py-4 text-xs font-semibold uppercase tracking-wide text-muted ${column.className ?? ''}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {safeRows.map((row, index) => (
            <tr
              key={row[rowKey] ?? index}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={
                onRowClick
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onRowClick(row)
                      }
                    }
                  : undefined
              }
              tabIndex={onRowClick ? 0 : undefined}
              className={onRowClick ? 'cursor-pointer transition hover:bg-page/70 focus:bg-page/70' : ''}
            >
              {safeColumns.map((column) => (
                <td
                  key={column.header}
                  className={`px-5 py-4 text-sm text-ink ${column.cellClassName ?? ''}`}
                >
                  {column.render ? column.render(row, index) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
