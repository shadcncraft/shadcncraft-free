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
import { Avatar, AvatarFallback, AvatarImage } from "@/radix/ui/avatar";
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

type MemberRole = "Owner" | "Admin" | "Member" | "Viewer";
type MemberStatus = "Active" | "Offline" | "Invited";

type Member = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: MemberRole;
  status: MemberStatus;
  joined: string;
};

type Table4Meta = {
  onRowAction?: (row: Member, action: string) => void;
  rowActionsDisabled?: boolean;
  removeMember: (id: string) => void;
};

const optionalColumns: { key: string; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status" },
  { key: "joined", label: "Joined" },
];

const roleFilters: { value: string; label: string }[] = [
  { value: "all", label: "Role" },
  { value: "Owner", label: "Owner" },
  { value: "Admin", label: "Admin" },
  { value: "Member", label: "Member" },
  { value: "Viewer", label: "Viewer" },
];

const statusBadgeVariant: Record<
  MemberStatus,
  React.ComponentProps<typeof Badge>["variant"]
> = {
  Active: "success",
  Offline: "outline",
  Invited: "warning",
};

const globalFilterFn: FilterFn<Member> = (row, _columnId, filterValue) => {
  const search = String(filterValue).trim().toLowerCase();

  if (search === "") {
    return true;
  }

  return (
    row.original.name.toLowerCase().includes(search) ||
    row.original.email.toLowerCase().includes(search)
  );
};

function getInitials(name: string) {
  const [first = "", second = ""] = name.trim().split(/\s+/);
  const initials = second ? first.charAt(0) + second.charAt(0) : first.slice(0, 2);
  return initials.toUpperCase();
}

const columns: ColumnDef<Member>[] = [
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
    header: "Member",
    cell: ({ row }) => (
      <Item size="xs" className="flex-nowrap p-0">
        <ItemMedia className="self-center">
          <Avatar>
            <AvatarImage src={row.original.avatar} alt={row.original.name} />
            <AvatarFallback>{getInitials(row.original.name)}</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent className="gap-0">
          <ItemTitle>{row.original.name}</ItemTitle>
          <ItemDescription>{row.original.email}</ItemDescription>
        </ItemContent>
      </Item>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "email",
    header: "Email",
    enableSorting: false,
  },
  {
    accessorKey: "role",
    header: "Role",
    filterFn: "equalsString",
    enableSorting: false,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<MemberStatus>("status");
      return <Badge variant={statusBadgeVariant[status]}>{status}</Badge>;
    },
    enableSorting: false,
  },
  {
    accessorKey: "joined",
    header: ({ column }) => (
      <ButtonSort sorted={column.getIsSorted()} onClick={() => column.toggleSorting()}>
        Joined
      </ButtonSort>
    ),
    cell: ({ row }) => format(parseISO(row.getValue<string>("joined")), "MMM d, yyyy"),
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
                (table.options.meta as Table4Meta).onRowAction?.(
                  row.original,
                  "view-profile"
                )
              }
              disabled={(table.options.meta as Table4Meta).rowActionsDisabled}
            >
              View profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                (table.options.meta as Table4Meta).onRowAction?.(
                  row.original,
                  "copy-email"
                )
              }
              disabled={(table.options.meta as Table4Meta).rowActionsDisabled}
            >
              Copy email
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => {
                (table.options.meta as Table4Meta).onRowAction?.(
                  row.original,
                  "remove-member"
                );
                (() =>
                  (table.options.meta as Table4Meta).removeMember(row.original.id))();
              }}
              disabled={(table.options.meta as Table4Meta).rowActionsDisabled}
            >
              Remove member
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

export type Table4Props = {
  /** Defaults to the sample rows. */
  members?: Member[];
  /** A row's menu item: the row and the item's action, such as "copy-email". */
  onRowAction?: (row: Member, action: string) => void;
  rowActionsDisabled?: boolean;
  /** Invite member: the toolbar button and the empty state's. */
  onInvite?: () => void;
  inviteDisabled?: boolean;
};

export function Table4({
  members: membersProp = membersData,
  onRowAction,
  rowActionsDisabled,
  onInvite,
  inviteDisabled,
}: Table4Props = {}) {
  "use no memo";

  const [members, setMembers] = useEditableRows<Member>(membersProp);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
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
      setMembers((previous) => {
        const oldIndex = previous.findIndex((item) => item.id === active.id);
        const newIndex = previous.findIndex((item) => item.id === over.id);
        return arrayMove(previous, oldIndex, newIndex);
      });
      // Persist the new order here (e.g. send the reordered ids to your API).
    }
  };

  const table = useReactTable({
    data: members,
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
      removeMember: (id: string) => {
        setMembers((previous) => previous.filter((item) => item.id !== id));
        setRowSelection((previous) => {
          if (!(id in previous)) {
            return previous;
          }
          const next = { ...previous };
          delete next[id];
          return next;
        });
      },
    } satisfies Table4Meta,
  });

  const roleFilter =
    (table.getColumn("role")?.getFilterValue() as string | undefined) ?? "all";
  const roleFilterLabel =
    roleFilters.find((filter) => filter.value === roleFilter)?.label ?? "Role";

  // Ids of the rendered rows, in display order, for SortableContext.
  const rowIds = table.getRowModel().rows.map((row) => row.id);

  return (
    <section className="flex flex-col gap-(--sc-space-5) px-(--sc-space-5) py-(--sc-space-10) md:px-(--sc-space-10)">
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
              placeholder="Filter members..."
              value={globalFilter}
              onChange={(e) => table.setGlobalFilter(String(e.target.value))}
            />
          </InputGroup>

          <Button onClick={onInvite} disabled={inviteDisabled} className="sm:hidden">
            Invite member
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-(--sc-space-2_5)">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {roleFilterLabel}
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
                value={roleFilter}
                onValueChange={(value) =>
                  table
                    .getColumn("role")
                    ?.setFilterValue(value === "all" ? undefined : value)
                }
              >
                {roleFilters.map((filter) => (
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

          <Button onClick={onInvite} disabled={inviteDisabled} className="max-sm:hidden">
            Invite member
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
                        <EmptyTitle>No members found</EmptyTitle>
                        <EmptyDescription>
                          Your search or filters did not match any members.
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

function DraggableRow({ row }: { row: Row<Member> }) {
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

function getAriaSort(column: Column<Member>): React.AriaAttributes["aria-sort"] {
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

const membersData: Member[] = [
  {
    id: "amelia-chen",
    name: "Amelia Chen",
    email: "amelia@shadcncraft.com",
    avatar: "https://assets.shadcncraft.com/images/registry/person-1.webp",
    role: "Owner",
    status: "Active",
    joined: "2024-01-08",
  },
  {
    id: "chanh-dai",
    name: "Chanh Dai",
    email: "dai@shadcncraft.com",
    avatar: "https://assets.shadcncraft.com/images/registry/person-2.webp",
    role: "Admin",
    status: "Active",
    joined: "2024-03-22",
  },
  {
    id: "hamish-oneill",
    name: "Hamish O’Neill",
    email: "hamish@shadcncraft.com",
    avatar: "https://assets.shadcncraft.com/images/registry/person-4.webp",
    role: "Admin",
    status: "Active",
    joined: "2024-01-08",
  },
  {
    id: "lena-pinot",
    name: "Léna Pinot",
    email: "lena@swile.co",
    avatar: "https://assets.shadcncraft.com/images/registry/person-7.webp",
    role: "Member",
    status: "Active",
    joined: "2025-09-14",
  },
  {
    id: "marcus-webb",
    name: "Marcus Webb",
    email: "marcus@webbdesign.io",
    avatar: "https://assets.shadcncraft.com/images/registry/person-5.webp",
    role: "Member",
    status: "Offline",
    joined: "2025-11-30",
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    email: "priya.s@fernhill.design",
    avatar: "https://assets.shadcncraft.com/images/registry/person-6.webp",
    role: "Member",
    status: "Active",
    joined: "2026-02-17",
  },
  {
    id: "tom-okafor",
    name: "Tom Okafor",
    email: "tom@quill.dev",
    role: "Viewer",
    status: "Invited",
    joined: "2026-06-29",
  },
  {
    id: "sofia-reyes",
    name: "Sofia Reyes",
    email: "sofia@lumen.co",
    avatar: "https://assets.shadcncraft.com/images/registry/person-3.webp",
    role: "Member",
    status: "Invited",
    joined: "2026-07-01",
  },
  {
    id: "mei-tanaka",
    name: "Mei Tanaka",
    email: "mei@shadcncraft.com",
    role: "Admin",
    status: "Active",
    joined: "2024-04-14",
  },
  {
    id: "jonas-weber",
    name: "Jonas Weber",
    email: "jonas@cobaltsys.com",
    role: "Member",
    status: "Active",
    joined: "2025-08-21",
  },
  {
    id: "aisha-bello",
    name: "Aisha Bello",
    email: "aisha@lumen.co",
    role: "Member",
    status: "Offline",
    joined: "2025-10-03",
  },
  {
    id: "owen-gallagher",
    name: "Owen Gallagher",
    email: "owen@quill.dev",
    role: "Viewer",
    status: "Invited",
    joined: "2025-12-05",
  },
  {
    id: "carlos-ibarra",
    name: "Carlos Ibarra",
    email: "carlos@swile.co",
    role: "Member",
    status: "Active",
    joined: "2026-05-09",
  },
  {
    id: "freya-lindqvist",
    name: "Freya Lindqvist",
    email: "freya@webbdesign.io",
    role: "Member",
    status: "Invited",
    joined: "2026-06-02",
  },
];
