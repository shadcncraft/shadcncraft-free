"use client";

import { useMemo, useState } from "react";

import {
  ActivityFeedItem1,
  type ActivityFeedItemType,
} from "@/radix/components/pro-application/activity-feed-item/activity-feed-item-1";
import { Button } from "@/radix/ui/button";
import { ButtonGroup } from "@/radix/ui/button-group";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/radix/ui/empty";
import { Input } from "@/radix/ui/input";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type ActivityFeed1Props = {
  heading?: string;
  /** Feed entries, newest first. */
  items?: ActivityFeedItemType[];
  searchPlaceholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  resetLabel?: string;
};

export function ActivityFeed1({
  heading = "Activity",
  items = activityItemsData,
  searchPlaceholder = "Search...",
  emptyTitle = "Activity feed is empty",
  emptyDescription = "No activities found matching your search, try adjusting your filters or reset the search.",
  resetLabel = "Reset search",
}: ActivityFeed1Props) {
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>("all");
  const [searchFilter, setSearchFilter] = useState<string>("");

  const filteredByType = useMemo(() => {
    if (selectedTypeFilter === "all") {
      return items;
    }

    if (selectedTypeFilter === "tasks") {
      return items.filter(
        (item) => item.type === "task-completed" || item.type === "file-upload"
      );
    }

    if (selectedTypeFilter === "meetings") {
      return items.filter((item) => item.type === "event-scheduled");
    }

    return [];
  }, [items, selectedTypeFilter]);

  const filteredItems = useMemo(() => {
    if (searchFilter.trim() === "") {
      return filteredByType;
    }

    return filteredByType.filter((item) =>
      item.actor.name.toLowerCase().includes(searchFilter.toLowerCase())
    );
  }, [filteredByType, searchFilter]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFilter(e.target.value);
  };

  const handleResetSearchFilter = () => {
    setSearchFilter("");
  };

  return (
    <section className="flex flex-col gap-(--sc-space-6) p-(--sc-space-6) lg:gap-(--sc-space-10) lg:p-(--sc-space-10)">
      {/* Header and Filters */}
      <div className="flex flex-col gap-(--sc-space-5)">
        <h2 className="cn-sc-text-2xl font-medium tracking-tight">{heading}</h2>

        <div className="flex flex-col gap-(--sc-space-3)">
          <Input
            placeholder={searchPlaceholder}
            className="w-full"
            value={searchFilter}
            onChange={handleSearch}
          />

          <ButtonGroup>
            <Button
              variant={selectedTypeFilter === "all" ? "outline" : "secondary"}
              onClick={() => setSelectedTypeFilter("all")}
              className="border"
            >
              All activities
            </Button>
            <Button
              variant={selectedTypeFilter === "tasks" ? "outline" : "secondary"}
              onClick={() => setSelectedTypeFilter("tasks")}
              className="border"
            >
              <IconPlaceholder
                lucide="FolderOpen"
                tabler="IconFolderOpen"
                hugeicons="FolderOpenIcon"
                phosphor="FolderOpenIcon"
                remixicon="RiFolderOpenLine"
              />{" "}
              Tasks
            </Button>
            <Button
              variant={selectedTypeFilter === "meetings" ? "outline" : "secondary"}
              onClick={() => setSelectedTypeFilter("meetings")}
              className="border"
            >
              <IconPlaceholder
                lucide="CalendarDays"
                tabler="IconCalendar"
                hugeicons="Calendar01Icon"
                phosphor="CalendarDotsIcon"
                remixicon="RiCalendarLine"
              />{" "}
              Meetings
            </Button>
          </ButtonGroup>
        </div>
      </div>

      {/* Activity Feed Items*/}
      <div className="flex flex-col gap-(--sc-space-1)">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => <ActivityFeedItem1 key={index} {...item} />)
        ) : (
          <Empty>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="Search"
                tabler="IconSearch"
                hugeicons="SearchIcon"
                phosphor="MagnifyingGlassIcon"
                remixicon="RiSearchLine"
              />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>{emptyTitle}</EmptyTitle>
              <EmptyDescription>{emptyDescription}</EmptyDescription>
            </EmptyHeader>

            <Button variant="outline" onClick={handleResetSearchFilter}>
              {resetLabel}
            </Button>
          </Empty>
        )}
      </div>
    </section>
  );
}

const activityItemsData: ActivityFeedItemType[] = [
  {
    type: "file-upload",
    actor: {
      name: "Lucy Aniston",
      avatarSrc: "https://assets.shadcncraft.com/images/registry/person-5.webp",
    },
    target: { fileName: "Report.pdf", targetName: "Legal folder" },
    timestamp: "10 mins ago",
  },
  {
    type: "task-completed",
    actor: {
      name: "Lucy Aniston",
      avatarSrc: "https://assets.shadcncraft.com/images/registry/person-5.webp",
    },
    target: { taskName: "Sprint 12" },
    timestamp: "9 mins ago",
  },
  {
    type: "event-scheduled",
    actor: {
      name: "Nathaniel Caldwell",
    },
    target: { eventName: "Team meeting", time: "4:00 PM - 5:00 PM" },
    timestamp: "2 mins ago",
  },
];
