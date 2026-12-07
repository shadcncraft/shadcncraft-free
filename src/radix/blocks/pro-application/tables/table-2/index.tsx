"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type FilterFn,
  type PaginationState,
  type Row,
  type RowData,
  type RowSelectionState,
  type SortDirection,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { format, parseISO } from "date-fns";

import { cn } from "@/radix/lib/utils";
import { Button } from "@/radix/ui/button";
import { Checkbox } from "@/radix/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/radix/ui/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/radix/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/radix/ui/input-group";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/radix/ui/item";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/radix/ui/pagination";
import { Badge } from "@/radix/ui/pro-application/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/radix/ui/table";
import { IconPlaceholder } from "@/icons/icon-placeholder";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    width?: string | number;
  }
}

type InvoiceStatus = "Paid" | "Pending" | "Overdue";

type Invoice = {
  id: string;
  client: string;
  status: InvoiceStatus;
  issued: string;
  due: string;
  amount: number;
};

/** A row menu item. "delete-invoice" also removes the row from the table. */
export type Table2RowAction = { value: string; label: string; destructive?: boolean };

const defaultRowActions: Table2RowAction[] = [
  { value: "view-invoice", label: "View invoice" },
  { value: "download-pdf", label: "Download PDF" },
  { value: "copy-link", label: "Copy link" },
  { value: "delete-invoice", label: "Delete invoice", destructive: true },
];

type Table2Meta = {
  onRowAction?: (row: Invoice, action: string) => void;
  rowActionsDisabled?: boolean;
  rowActions: Table2RowAction[];
  currency: string;
  deleteInvoice: (id: string) => void;
};

const optionalColumns: { key: string; label: string }[] = [
  { key: "status", label: "Status" },
  { key: "issued", label: "Issued" },
  { key: "due", label: "Due" },
  { key: "amount", label: "Amount" },
];

const statusFilters: { value: string; label: string }[] = [
  { value: "all", label: "Status" },
  { value: "Paid", label: "Paid" },
  { value: "Pending", label: "Pending" },
  { value: "Overdue", label: "Overdue" },
];

const statusBadgeVariant: Record<
  InvoiceStatus,
  React.ComponentProps<typeof Badge>["variant"]
> = {
  Paid: "success",
  Pending: "warning",
  Overdue: "destructive",
};

const rowsPerPage = 8;

/** Amounts in the table's currency (ISO 4217), formatted for en-US. */
const formatAmount = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);

const globalFilterFn: FilterFn<Invoice> = (row, _columnId, filterValue) => {
  const search = String(filterValue).trim().toLowerCase();

  if (search === "") {
    return true;
  }

  return (
    row.original.id.toLowerCase().includes(search) ||
    row.original.client.toLowerCase().includes(search)
  );
};

const FILE_TYPE_ICON_BASE_URL = "https://assets.shadcncraft.com/registry/file-types";

function InvoiceFileIcon({ className }: { className?: string }) {
  return (
    <>
      <img
        src={`${FILE_TYPE_ICON_BASE_URL}/pdf-small.webp`}
        alt="pdf"
        className={cn("size-8 shrink-0 object-contain dark:hidden", className)}
      />
      <img
        src={`${FILE_TYPE_ICON_BASE_URL}/dark/pdf-small.webp`}
        alt="pdf"
        className={cn("hidden size-8 shrink-0 object-contain dark:block", className)}
      />
    </>
  );
}

const columns: ColumnDef<Invoice>[] = [
  {
    id: "drag",
    header: () => <span className="sr-only">Reorder</span>,
    cell: ({ row, table }) => (
      <RowDragHandle rowId={row.id} disabled={table.getState().sorting.length > 0} />
    ),
    meta: { width: "1%" },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        className="me-1"
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
        }
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        className="me-1"
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked === true)}
      />
    ),
    meta: { width: "1%" },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: "invoice",
    accessorKey: "id",
    header: ({ column }) => (
      <ButtonSort sorted={column.getIsSorted()} onClick={() => column.toggleSorting()}>
        Invoice
      </ButtonSort>
    ),
    cell: ({ row }) => (
      <Item size="xs" className="flex-nowrap p-0">
        <ItemMedia>
          <InvoiceFileIcon />
        </ItemMedia>
        <ItemContent className="gap-0">
          <ItemTitle>{row.original.id}</ItemTitle>
          <ItemDescription>{row.original.client}</ItemDescription>
        </ItemContent>
      </Item>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<InvoiceStatus>("status");
      return <Badge variant={statusBadgeVariant[status]}>{status}</Badge>;
    },
    filterFn: "equalsString",
  },
  {
    accessorKey: "issued",
    header: "Issued",
    cell: ({ row }) => format(parseISO(row.getValue<string>("issued")), "MMM d, yyyy"),
  },
  {
    accessorKey: "due",
    header: "Due",
    cell: ({ row }) => format(parseISO(row.getValue<string>("due")), "MMM d, yyyy"),
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <ButtonSort
        align="right"
        sorted={column.getIsSorted()}
        onClick={() => column.toggleSorting()}
      >
        Amount
      </ButtonSort>
    ),
    cell: ({ row, table }) => (
      <div className="text-end font-medium tabular-nums">
        {formatAmount(
          row.getValue<number>("amount"),
          (table.options.meta as Table2Meta).currency
        )}
      </div>
    ),
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row, table }) => (
      <div className="text-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <span className="sr-only">Open row actions</span>
              <IconPlaceholder
                lucide="MoreHorizontalIcon"
                tabler="IconDots"
                hugeicons="MoreHorizontalIcon"
                phosphor="DotsThreeIcon"
                remixicon="RiMoreLine"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-fit" align="end">
            {(table.options.meta as Table2Meta).rowActions.map((item, index) => (
              <React.Fragment key={item.value}>
                {item.destructive && index > 0 && <DropdownMenuSeparator />}
                <DropdownMenuItem
                  variant={item.destructive ? "destructive" : undefined}
                  onClick={() => {
                    const meta = table.options.meta as Table2Meta;
                    meta.onRowAction?.(row.original, item.value);
                    if (item.value === "delete-invoice")
                      meta.deleteInvoice(row.original.id);
                  }}
                  disabled={(table.options.meta as Table2Meta).rowActionsDisabled}
                >
                  {item.label}
                </DropdownMenuItem>
              </React.Fragment>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
    meta: { width: 56 },
    enableSorting: false,
    enableHiding: false,
  },
];

/**
 * Rows from props with the table's own edits (removals, toggles) replayed on
 * top, so the host can still replace the data afterwards.
 */
function useEditableRows<T>(rows: T[]) {
  const [edits, setEdits] = React.useState<((current: T[]) => T[])[]>([]);
  const value = React.useMemo(
    () => edits.reduce((current, edit) => edit(current), rows),
    [edits, rows]
  );
  const update = (next: T[] | ((current: T[]) => T[])) =>
    setEdits((previous) => [...previous, typeof next === "function" ? next : () => next]);
  return [value, update] as const;
}

export type Table2Props = {
  /** A title above the toolbar. Omit for none. */
  heading?: string;
  /** A line under the heading. */
  description?: string;
  /** Drop the section padding, so the table lines up with cards on an app page. */
  flush?: boolean;
  /** Defaults to the sample rows. */
  invoices?: Invoice[];
  /** ISO 4217 code for the amounts. Defaults to USD. */
  currency?: string;
  /** The row menu, in order; a destructive item gets a separator before it. */
  rowActions?: Table2RowAction[];
  /** A row's menu item: the row and the item's action, such as "copy-email". */
  onRowAction?: (row: Invoice, action: string) => void;
  rowActionsDisabled?: boolean;
  /** The toolbar's add button. */
  onAdd?: () => void;
  addDisabled?: boolean;
  /** The add button's label. "" hides it. */
  addLabel?: string;
  /** Row checkboxes and the selection bar. false removes both. */
  showSelection?: boolean;
  /** The selection bar: the selected rows and the button's action (download-pdf, copy-link). */
  onBulkAction?: (rows: Invoice[], action: string) => void;
  bulkActionsDisabled?: boolean;
};

export function Table2({
  heading,
  description,
  flush = false,
  invoices: invoicesProp = invoicesData,
  currency = "USD",
  rowActions = defaultRowActions,
  onRowAction,
  rowActionsDisabled,
  onAdd,
  addDisabled,
  addLabel = "New invoice",
  showSelection = true,
  onBulkAction,
  bulkActionsDisabled,
}: Table2Props = {}) {
  "use no memo";

  const [invoices, setInvoices] = useEditableRows<Invoice>(invoicesProp);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({
    "INV-0041": true,
    "INV-0040": true,
  });
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: rowsPerPage,
  });

  // Stable id so the DndContext markup matches between server and client.
  const sortableId = React.useId();

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setInvoices((previous) => {
        const oldIndex = previous.findIndex((item) => item.id === active.id);
        const newIndex = previous.findIndex((item) => item.id === over.id);
        return arrayMove(previous, oldIndex, newIndex);
      });
      // Persist the new order here (e.g. send the reordered ids to your API).
    }
  };

  const shownColumns = React.useMemo(
    () => (showSelection ? columns : columns.filter((column) => column.id !== "select")),
    [showSelection]
  );

  const table = useReactTable({
    data: invoices,
    columns: shownColumns,
    enableRowSelection: showSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
      pagination,
    },
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    globalFilterFn,
    meta: {
      onRowAction,
      rowActionsDisabled,
      rowActions,
      currency,
      deleteInvoice: (id: string) => {
        setInvoices((previous) => previous.filter((item) => item.id !== id));
        setRowSelection((previous) => {
          if (!(id in previous)) {
            return previous;
          }
          const next = { ...previous };
          delete next[id];
          return next;
        });
      },
    } satisfies Table2Meta,
  });

  const statusFilter =
    (table.getColumn("status")?.getFilterValue() as string | undefined) ?? "all";
  const statusFilterLabel =
    statusFilters.find((filter) => filter.value === statusFilter)?.label ?? "Status";

  const selectedCount = table.getSelectedRowModel().rows.length;
  const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);

  const pageCount = Math.max(1, table.getPageCount());
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageWindowStart = Math.max(1, Math.min(currentPage - 1, pageCount - 2));
  const pageNumbers = Array.from(
    { length: Math.min(3, pageCount) },
    (_, index) => pageWindowStart + index
  );
  const showEllipsis = pageNumbers[pageNumbers.length - 1] < pageCount;

  const handleGoToPage = (nextPage: number) => {
    if (nextPage >= 1 && nextPage <= pageCount) {
      table.setPageIndex(nextPage - 1);
    }
  };

  // Ids of the rendered rows, in display order, for SortableContext.
  const rowIds = table.getRowModel().rows.map((row) => row.id);

  return (
    <section
      className={cn(
        "relative flex flex-col gap-(--sc-space-5)",
        !flush && "px-(--sc-space-5) py-(--sc-space-10) md:px-(--sc-space-10)"
      )}
    >
      {heading && (
        <div className="flex flex-col gap-(--sc-space-0_5)">
          <h2 className="font-heading cn-sc-text-xl font-semibold text-balance">
            {heading}
          </h2>
          {description && (
            <p className="cn-sc-text-sm text-balance text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-(--sc-space-2_5) sm:flex-row sm:items-end sm:justify-between">
        <div className="flex gap-(--sc-space-2_5)">
          <InputGroup className="sm:w-64">
            <InputGroupAddon>
              <IconPlaceholder
                lucide="Search"
                tabler="IconSearch"
                hugeicons="SearchIcon"
                phosphor="MagnifyingGlassIcon"
                remixicon="RiSearchLine"
              />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Filter invoices..."
              value={globalFilter}
              onChange={(e) => table.setGlobalFilter(String(e.target.value))}
            />
          </InputGroup>

          {addLabel && (
            <Button onClick={onAdd} disabled={addDisabled} className="sm:hidden">
              {addLabel}
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-(--sc-space-2_5)">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {statusFilterLabel}
                <IconPlaceholder
                  lucide="ChevronDownIcon"
                  tabler="IconChevronDown"
                  hugeicons="ArrowDown01Icon"
                  phosphor="CaretDownIcon"
                  remixicon="RiArrowDownSLine"
                />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-fit" align="end">
              <DropdownMenuRadioGroup
                value={statusFilter}
                onValueChange={(value) =>
                  table
                    .getColumn("status")
                    ?.setFilterValue(value === "all" ? undefined : value)
                }
              >
                {statusFilters.map((filter) => (
                  <DropdownMenuRadioItem key={filter.value} value={filter.value}>
                    {filter.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Columns
                <IconPlaceholder
                  lucide="ChevronDownIcon"
                  tabler="IconChevronDown"
                  hugeicons="ArrowDown01Icon"
                  phosphor="CaretDownIcon"
                  remixicon="RiArrowDownSLine"
                />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-fit" align="end">
              {optionalColumns.map((column) => {
                const tableColumn = table.getColumn(column.key);

                if (!tableColumn) {
                  return null;
                }

                return (
                  <DropdownMenuCheckboxItem
                    key={column.key}
                    checked={tableColumn.getIsVisible()}
                    onCheckedChange={(checked) =>
                      tableColumn.toggleVisibility(checked === true)
                    }
                  >
                    {column.label}
                  </DropdownMenuCheckboxItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {addLabel && (
            <Button onClick={onAdd} disabled={addDisabled} className="max-sm:hidden">
              {addLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <DndContext
        id={sortableId}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        sensors={sensors}
        onDragEnd={handleDragEnd}
      >
        <div className="overflow-hidden rounded-(--sc-radius-card) border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      aria-sort={getAriaSort(header.column)}
                      className="first:ps-(--sc-space-5) last:pe-(--sc-space-5)"
                      style={{ width: header.column.columnDef.meta?.width }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                <SortableContext items={rowIds} strategy={verticalListSortingStrategy}>
                  {table.getRowModel().rows.map((row) => (
                    <DraggableRow key={row.id} row={row} />
                  ))}
                </SortableContext>
              ) : (
                <TableRow className="hover:bg-inherit">
                  <TableCell
                    colSpan={table.getVisibleLeafColumns().length}
                    className="p-0"
                  >
                    <Empty className="py-(--sc-space-20)">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <IconPlaceholder
                            lucide="Search"
                            tabler="IconSearch"
                            hugeicons="SearchIcon"
                            phosphor="MagnifyingGlassIcon"
                            remixicon="RiSearchLine"
                          />
                        </EmptyMedia>
                        <EmptyTitle>No invoices found</EmptyTitle>
                        <EmptyDescription>
                          Your search or filters did not match any invoices.
                        </EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </DndContext>

      {/* Pagination: nothing to page through when every row fits on one page. */}
      {pageCount > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-disabled={currentPage === 1}
                className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                onClick={(e) => {
                  e.preventDefault();
                  handleGoToPage(currentPage - 1);
                }}
              />
            </PaginationItem>
            {pageNumbers.map((pageNumber) => (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  href="#"
                  isActive={pageNumber === currentPage}
                  onClick={(e) => {
                    e.preventDefault();
                    handleGoToPage(pageNumber);
                  }}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            ))}
            {showEllipsis && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                aria-disabled={currentPage === pageCount}
                className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
                onClick={(e) => {
                  e.preventDefault();
                  handleGoToPage(currentPage + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Bulk action bar */}
      {showSelection && selectedCount > 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 flex justify-center px-(--sc-space-5)">
          <div className="cn-popover-content pointer-events-auto flex-row items-center gap-(--sc-space-2_5)">
            <span className="whitespace-nowrap">{selectedCount} selected</span>
            <Button
              variant="outline"
              onClick={() => onBulkAction?.(selectedRows, "download-pdf")}
              disabled={bulkActionsDisabled}
            >
              Download PDF
            </Button>
            <Button
              variant="outline"
              onClick={() => onBulkAction?.(selectedRows, "copy-link")}
              disabled={bulkActionsDisabled}
            >
              Copy link
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

function RowDragHandle({ rowId, disabled }: { rowId: string; disabled?: boolean }) {
  const { attributes, listeners } = useSortable({ id: rowId, disabled });

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="cursor-grab text-muted-foreground active:cursor-grabbing"
      disabled={disabled}
      {...attributes}
      {...listeners}
    >
      <span className="sr-only">Drag to reorder</span>
      <IconPlaceholder
        lucide="GripVerticalIcon"
        tabler="IconGripVertical"
        hugeicons="DragDropVerticalIcon"
        phosphor="DotsSixVerticalIcon"
        remixicon="RiDraggable"
      />
    </Button>
  );
}

function DraggableRow({ row }: { row: Row<Invoice> }) {
  "use no memo";

  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.id,
  });

  return (
    <TableRow
      ref={setNodeRef}
      data-dragging={isDragging}
      data-state={row.getIsSelected() && "selected"}
      className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell
          key={cell.id}
          className="first:ps-(--sc-space-5) last:pe-(--sc-space-5)"
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}

function getAriaSort(column: Column<Invoice>): React.AriaAttributes["aria-sort"] {
  if (!column.getCanSort()) {
    return undefined;
  }

  const sorted = column.getIsSorted();
  return sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none";
}

function ButtonSort({
  className,
  children,
  align = "left",
  sorted = false,
  ...props
}: React.ComponentProps<typeof Button> & {
  align?: "left" | "right";
  sorted?: false | SortDirection;
}) {
  return (
    <div data-align={align} className="data-[align=right]:text-end">
      <Button
        className={cn(
          "px-(--sc-space-2_5) data-[align=left]:-translate-x-(--sc-space-2_5) data-[align=right]:translate-x-(--sc-space-2_5) rtl:data-[align=left]:translate-x-(--sc-space-2_5) rtl:data-[align=right]:-translate-x-(--sc-space-2_5)",
          className
        )}
        variant="ghost"
        data-align={align}
        data-sorted={sorted || undefined}
        {...props}
      >
        {children}
        {sorted === "asc" ? (
          <IconPlaceholder
            lucide="ArrowUpIcon"
            tabler="IconArrowUp"
            hugeicons="ArrowUpIcon"
            phosphor="ArrowUpIcon"
            remixicon="RiArrowUpLine"
          />
        ) : sorted === "desc" ? (
          <IconPlaceholder
            lucide="ArrowDownIcon"
            tabler="IconArrowDown"
            hugeicons="ArrowDownIcon"
            phosphor="ArrowDownIcon"
            remixicon="RiArrowDownLine"
          />
        ) : (
          <IconPlaceholder
            lucide="ArrowUpDownIcon"
            hugeicons="ArrowUpDownIcon"
            tabler="IconArrowsSort"
            phosphor="ArrowsDownUpIcon"
            remixicon="RiArrowUpDownLine"
          />
        )}
      </Button>
    </div>
  );
}

const invoicesData: Invoice[] = [
  {
    id: "INV-0041",
    client: "Acme Corp",
    status: "Paid",
    issued: "2026-06-01",
    due: "2026-06-15",
    amount: 1250,
  },
  {
    id: "INV-0040",
    client: "Northwind Labs",
    status: "Paid",
    issued: "2026-06-01",
    due: "2026-06-15",
    amount: 890,
  },
  {
    id: "INV-0039",
    client: "Lumen & Co",
    status: "Pending",
    issued: "2026-05-28",
    due: "2026-06-11",
    amount: 2400,
  },
  {
    id: "INV-0038",
    client: "Fernhill Studio",
    status: "Overdue",
    issued: "2026-05-12",
    due: "2026-05-26",
    amount: 560,
  },
  {
    id: "INV-0037",
    client: "Baxter Freight",
    status: "Paid",
    issued: "2026-05-01",
    due: "2026-05-15",
    amount: 1250,
  },
  {
    id: "INV-0036",
    client: "Hoku Health",
    status: "Overdue",
    issued: "2026-04-14",
    due: "2026-04-28",
    amount: 3180,
  },
  {
    id: "INV-0035",
    client: "Quill Analytics",
    status: "Paid",
    issued: "2026-04-01",
    due: "2026-04-15",
    amount: 890,
  },
  {
    id: "INV-0034",
    client: "Marlow & Sons",
    status: "Pending",
    issued: "2026-03-30",
    due: "2026-04-13",
    amount: 720,
  },
  {
    id: "INV-0033",
    client: "Peak Outfitters",
    status: "Paid",
    issued: "2026-03-18",
    due: "2026-04-01",
    amount: 1480,
  },
  {
    id: "INV-0032",
    client: "Solstice Media",
    status: "Paid",
    issued: "2026-03-09",
    due: "2026-03-23",
    amount: 640,
  },
  {
    id: "INV-0031",
    client: "Harbor & Vine",
    status: "Overdue",
    issued: "2026-03-02",
    due: "2026-03-16",
    amount: 980,
  },
  {
    id: "INV-0030",
    client: "Cobalt Systems",
    status: "Paid",
    issued: "2026-02-24",
    due: "2026-03-10",
    amount: 2075,
  },
  {
    id: "INV-0029",
    client: "Willow Works",
    status: "Paid",
    issued: "2026-02-16",
    due: "2026-03-02",
    amount: 460,
  },
  {
    id: "INV-0028",
    client: "Atlas Robotics",
    status: "Paid",
    issued: "2026-02-09",
    due: "2026-02-23",
    amount: 4180,
  },
  {
    id: "INV-0027",
    client: "Juniper Loft",
    status: "Pending",
    issued: "2026-02-02",
    due: "2026-02-16",
    amount: 380,
  },
  {
    id: "INV-0026",
    client: "Meridian Legal",
    status: "Paid",
    issued: "2026-01-26",
    due: "2026-02-09",
    amount: 1620,
  },
  {
    id: "INV-0025",
    client: "Acme Corp",
    status: "Paid",
    issued: "2026-01-19",
    due: "2026-02-02",
    amount: 1250,
  },
  {
    id: "INV-0024",
    client: "Northwind Labs",
    status: "Paid",
    issued: "2026-01-12",
    due: "2026-01-26",
    amount: 890,
  },
  {
    id: "INV-0023",
    client: "Lumen & Co",
    status: "Paid",
    issued: "2026-01-05",
    due: "2026-01-19",
    amount: 2400,
  },
  {
    id: "INV-0022",
    client: "Fernhill Studio",
    status: "Paid",
    issued: "2025-12-29",
    due: "2026-01-12",
    amount: 560,
  },
  {
    id: "INV-0021",
    client: "Peak Outfitters",
    status: "Overdue",
    issued: "2025-12-22",
    due: "2026-01-05",
    amount: 1480,
  },
  {
    id: "INV-0020",
    client: "Hoku Health",
    status: "Paid",
    issued: "2025-12-15",
    due: "2025-12-29",
    amount: 3180,
  },
  {
    id: "INV-0019",
    client: "Quill Analytics",
    status: "Paid",
    issued: "2025-12-08",
    due: "2025-12-22",
    amount: 890,
  },
  {
    id: "INV-0018",
    client: "Solstice Media",
    status: "Paid",
    issued: "2025-12-01",
    due: "2025-12-15",
    amount: 640,
  },
  {
    id: "INV-0017",
    client: "Cobalt Systems",
    status: "Paid",
    issued: "2025-11-24",
    due: "2025-12-08",
    amount: 2075,
  },
  {
    id: "INV-0016",
    client: "Baxter Freight",
    status: "Paid",
    issued: "2025-11-17",
    due: "2025-12-01",
    amount: 720,
  },
];
