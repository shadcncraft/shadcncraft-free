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
import { Badge } from "@/radix/ui/pro-application/badge";
import {
  DataTablePagination,
  DataTablePaginationButtons,
  DataTablePaginationControls,
  DataTablePaginationInfo,
  DataTablePaginationPageInfo,
  DataTablePaginationPageSize,
} from "@/radix/ui/pro-application/data-table-pagination";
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

type CustomerPlan = "Enterprise" | "Team" | "Pro" | "Free";
type CustomerStatus = string;

export type Table1Customer = {
  id: string;
  name: string;
  email: string;
  plan: CustomerPlan;
  mrr: number;
  status: CustomerStatus;
  created: string;
};

type Customer = Table1Customer;

type Table1Meta = {
  onRowAction?: (row: Customer, action: string) => void;
  rowActionsDisabled?: boolean;
  deleteCustomer: (id: string) => void;
};

const optionalColumns: { key: string; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "plan", label: "Plan" },
  { key: "mrr", label: "MRR" },
  { key: "status", label: "Status" },
  { key: "created", label: "Created" },
];

const planFilters: { value: string; label: string }[] = [
  { value: "all", label: "All customers" },
  { value: "Enterprise", label: "Enterprise" },
  { value: "Team", label: "Team" },
  { value: "Pro", label: "Pro" },
  { value: "Free", label: "Free" },
];

const densityOptions: { value: string; label: string }[] = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

const statusBadgeVariant: Record<
  CustomerStatus,
  React.ComponentProps<typeof Badge>["variant"]
> = {
  Active: "success",
  Trial: "warning",
  Churned: "destructive",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const globalFilterFn: FilterFn<Customer> = (row, _columnId, filterValue) => {
  const search = String(filterValue).trim().toLowerCase();

  if (search === "") {
    return true;
  }

  return (
    row.original.name.toLowerCase().includes(search) ||
    row.original.email.toLowerCase().includes(search)
  );
};

const createColumns = (
  statusLabel: string,
  statusVariants: Record<string, React.ComponentProps<typeof Badge>["variant"]>
): ColumnDef<Customer>[] => [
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
    accessorKey: "name",
    header: ({ column }) => (
      <ButtonSort sorted={column.getIsSorted()} onClick={() => column.toggleSorting()}>
        Name
      </ButtonSort>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => (
      <Badge variant="outline">{row.getValue<CustomerPlan>("plan")}</Badge>
    ),
    filterFn: "equalsString",
  },
  {
    accessorKey: "mrr",
    header: ({ column }) => (
      <ButtonSort
        align="right"
        sorted={column.getIsSorted()}
        onClick={() => column.toggleSorting()}
      >
        MRR
      </ButtonSort>
    ),
    cell: ({ row }) => (
      <div className="text-end tabular-nums">
        {currencyFormatter.format(row.getValue<number>("mrr"))}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: statusLabel,
    cell: ({ row }) => {
      const status = row.getValue<CustomerStatus>("status");
      return <Badge variant={statusVariants[status] ?? "secondary"}>{status}</Badge>;
    },
  },
  {
    accessorKey: "created",
    header: "Created",
    cell: ({ row }) => format(parseISO(row.getValue<string>("created")), "MMM d, yyyy"),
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
            <DropdownMenuItem
              onClick={() =>
                (table.options.meta as Table1Meta).onRowAction?.(
                  row.original,
                  "view-customer"
                )
              }
              disabled={(table.options.meta as Table1Meta).rowActionsDisabled}
            >
              View customer
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                (table.options.meta as Table1Meta).onRowAction?.(
                  row.original,
                  "copy-email"
                )
              }
              disabled={(table.options.meta as Table1Meta).rowActionsDisabled}
            >
              Copy email
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => {
                (table.options.meta as Table1Meta).onRowAction?.(
                  row.original,
                  "delete-customer"
                );
                (() =>
                  (table.options.meta as Table1Meta).deleteCustomer(row.original.id))();
              }}
              disabled={(table.options.meta as Table1Meta).rowActionsDisabled}
            >
              Delete customer
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
    meta: { width: 56 },
    enableSorting: false,
    enableHiding: false,
  },
];

export function Table1({
  data = customersData,
  statusLabel = "Status",
  statusVariants = statusBadgeVariant,
  initialSelection = { "northwind-labs": true, "lumen-co": true },
  className,
  onRowAction,
  rowActionsDisabled,
  onExport,
  exportDisabled,
  onBulkAction,
  bulkActionsDisabled,
}: {
  data?: Table1Customer[];
  statusLabel?: string;
  statusVariants?: Record<string, React.ComponentProps<typeof Badge>["variant"]>;
  initialSelection?: RowSelectionState;
  className?: string;
  /** A row's menu item: the row and the item's action, such as "copy-email". */
  onRowAction?: (row: Customer, action: string) => void;
  rowActionsDisabled?: boolean;
  /** The toolbar's Export button. */
  onExport?: () => void;
  exportDisabled?: boolean;
  /** The selection bar: the selected rows and the button's action (export-csv, delete). */
  onBulkAction?: (rows: Customer[], action: string) => void;
  bulkActionsDisabled?: boolean;
} = {}) {
  "use no memo";

  const [customers, setCustomers] = useEditableRows<Customer>(data);
  const [density, setDensity] = React.useState("comfortable");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] =
    React.useState<RowSelectionState>(initialSelection);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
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
      setCustomers((previous) => {
        const oldIndex = previous.findIndex((item) => item.id === active.id);
        const newIndex = previous.findIndex((item) => item.id === over.id);
        return arrayMove(previous, oldIndex, newIndex);
      });
      // Persist the new order here (e.g. send the reordered ids to your API).
    }
  };

  const columns = React.useMemo(
    () => createColumns(statusLabel, statusVariants),
    [statusLabel, statusVariants]
  );

  const table = useReactTable({
    data: customers,
    columns,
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
      deleteCustomer: (id: string) => {
        setCustomers((previous) => previous.filter((item) => item.id !== id));
        setRowSelection((previous) => {
          if (!(id in previous)) {
            return previous;
          }
          const next = { ...previous };
          delete next[id];
          return next;
        });
      },
    } satisfies Table1Meta,
  });

  const handleDeleteSelected = () => {
    onBulkAction?.(
      table.getSelectedRowModel().rows.map((row) => row.original),
      "delete"
    );
    setCustomers((previous) => previous.filter((customer) => !rowSelection[customer.id]));
    setRowSelection({});
  };

  const planFilter =
    (table.getColumn("plan")?.getFilterValue() as string | undefined) ?? "all";
  const planFilterLabel =
    planFilters.find((filter) => filter.value === planFilter)?.label ?? "All customers";
  const densityLabel =
    densityOptions.find((option) => option.value === density)?.label ?? "Comfortable";

  const selectedCount = table.getSelectedRowModel().rows.length;
  const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);

  // Ids of the rendered rows, in display order, for SortableContext.
  const rowIds = table.getRowModel().rows.map((row) => row.id);

  return (
    <section
      className={cn(
        "relative flex flex-col gap-(--sc-space-5) px-(--sc-space-5) py-(--sc-space-10) md:px-(--sc-space-10)",
        className
      )}
    >
      {/* Toolbar */}
      <div className="flex flex-col gap-(--sc-space-2_5) sm:flex-row sm:items-end sm:justify-between">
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
            placeholder="Filter customers..."
            value={globalFilter}
            onChange={(e) => table.setGlobalFilter(String(e.target.value))}
          />
        </InputGroup>

        <div className="flex flex-wrap items-center gap-(--sc-space-2_5)">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {planFilterLabel}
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
                value={planFilter}
                onValueChange={(value) =>
                  table
                    .getColumn("plan")
                    ?.setFilterValue(value === "all" ? undefined : value)
                }
              >
                {planFilters.map((filter) => (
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
                {densityLabel}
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
              <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
                {densityOptions.map((option) => (
                  <DropdownMenuRadioItem key={option.value} value={option.value}>
                    {option.label}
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
                    {column.key === "status" ? statusLabel : column.label}
                  </DropdownMenuCheckboxItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button onClick={onExport} disabled={exportDisabled} variant="outline">
            Export
          </Button>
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
          <Table
            className={density === "compact" ? "[&_td]:py-(--sc-space-0_5)" : undefined}
          >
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
                        <EmptyTitle>No customers found</EmptyTitle>
                        <EmptyDescription>
                          Your search or filters did not match any customers.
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

      {/* Pagination */}
      <DataTablePagination table={table}>
        <DataTablePaginationInfo className="max-sm:hidden" />

        <DataTablePaginationControls className="max-sm:justify-between">
          <DataTablePaginationPageSize className="max-sm:hidden" />
          <DataTablePaginationPageInfo />
          <DataTablePaginationButtons />
        </DataTablePaginationControls>
      </DataTablePagination>

      {/* Bulk action bar */}
      {selectedCount > 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 flex justify-center px-(--sc-space-5)">
          <div className="cn-popover-content pointer-events-auto flex-row items-center gap-(--sc-space-2_5)">
            <span className="whitespace-nowrap">{selectedCount} selected</span>
            <Button
              variant="outline"
              onClick={() => onBulkAction?.(selectedRows, "export-csv")}
              disabled={bulkActionsDisabled}
            >
              Export CSV
            </Button>
            <Button
              variant="ghost"
              className="bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive"
              onClick={handleDeleteSelected}
              disabled={bulkActionsDisabled}
            >
              Delete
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

function DraggableRow({ row }: { row: Row<Customer> }) {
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

function getAriaSort(column: Column<Customer>): React.AriaAttributes["aria-sort"] {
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

const customersData: Customer[] = [
  {
    id: "acme-corp",
    name: "Acme Corp",
    email: "billing@acme.com",
    plan: "Enterprise",
    mrr: 2490,
    status: "Active",
    created: "2026-01-12",
  },
  {
    id: "northwind-labs",
    name: "Northwind Labs",
    email: "ops@northwind.io",
    plan: "Team",
    mrr: 890,
    status: "Active",
    created: "2026-02-03",
  },
  {
    id: "lumen-co",
    name: "Lumen & Co",
    email: "hello@lumen.co",
    plan: "Pro",
    mrr: 49,
    status: "Trial",
    created: "2026-06-21",
  },
  {
    id: "fernhill-studio",
    name: "Fernhill Studio",
    email: "team@fernhill.design",
    plan: "Pro",
    mrr: 49,
    status: "Active",
    created: "2026-03-18",
  },
  {
    id: "baxter-freight",
    name: "Baxter Freight",
    email: "it@baxterfreight.com",
    plan: "Team",
    mrr: 890,
    status: "Churned",
    created: "2025-11-02",
  },
  {
    id: "hoku-health",
    name: "Hoku Health",
    email: "admin@hoku.health",
    plan: "Enterprise",
    mrr: 3120,
    status: "Active",
    created: "2026-04-09",
  },
  {
    id: "quill-analytics",
    name: "Quill Analytics",
    email: "dev@quill.dev",
    plan: "Free",
    mrr: 0,
    status: "Trial",
    created: "2026-06-28",
  },
  {
    id: "marlow-sons",
    name: "Marlow & Sons",
    email: "accounts@marlow.co",
    plan: "Pro",
    mrr: 49,
    status: "Active",
    created: "2026-05-05",
  },
  {
    id: "peak-outfitters",
    name: "Peak Outfitters",
    email: "hello@peakoutfitters.com",
    plan: "Team",
    mrr: 890,
    status: "Active",
    created: "2025-12-14",
  },
  {
    id: "solstice-media",
    name: "Solstice Media",
    email: "billing@solstice.media",
    plan: "Pro",
    mrr: 49,
    status: "Active",
    created: "2026-01-30",
  },
  {
    id: "harbor-vine",
    name: "Harbor & Vine",
    email: "owners@harborvine.com",
    plan: "Free",
    mrr: 0,
    status: "Trial",
    created: "2026-06-11",
  },
  {
    id: "cobalt-systems",
    name: "Cobalt Systems",
    email: "finance@cobaltsys.com",
    plan: "Enterprise",
    mrr: 2075,
    status: "Active",
    created: "2025-10-21",
  },
  {
    id: "willow-works",
    name: "Willow Works",
    email: "studio@willowworks.co",
    plan: "Pro",
    mrr: 49,
    status: "Churned",
    created: "2025-09-08",
  },
  {
    id: "atlas-robotics",
    name: "Atlas Robotics",
    email: "ops@atlasrobotics.ai",
    plan: "Enterprise",
    mrr: 4180,
    status: "Active",
    created: "2026-02-27",
  },
  {
    id: "juniper-loft",
    name: "Juniper Loft",
    email: "stay@juniperloft.com",
    plan: "Free",
    mrr: 0,
    status: "Trial",
    created: "2026-07-02",
  },
  {
    id: "meridian-legal",
    name: "Meridian Legal",
    email: "admin@meridianlegal.com",
    plan: "Team",
    mrr: 890,
    status: "Active",
    created: "2026-03-03",
  },
]; /**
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
