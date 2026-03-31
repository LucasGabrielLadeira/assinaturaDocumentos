"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
// ─── Types ────────────────────────────────────────────────────────────────────

export interface TransferItem {
    id: string;
    label: string;
}

export interface TransferListProps {
    /** Items rendered on the left panel */
    initialLeft: TransferItem[];
    /** Items rendered on the right panel */
    initialRight?: TransferItem[];
    /** Title shown above the left panel */
    leftTitle?: string;
    /** Title shown above the right panel */
    rightTitle?: string;
    /** Called whenever items move from left → right */
    onMoveToRight?: (items: TransferItem[]) => void;
    /** Called whenever items move from right → left */
    onMoveToLeft?: (items: TransferItem[]) => void;
    /** Called when "Apply" is clicked — receives the final left & right state */
    onApply?: (left: TransferItem[], right: TransferItem[]) => void;
    /** Called when "Cancel" is clicked */
    onCancel?: () => void;
}

// ─── SearchInput ──────────────────────────────────────────────────────────────

function SearchInput({
    value,
    onChange,
}: {
    value: string;
    onChange: (v: string) => void;
}) {
    return (
        <div className="relative flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
                placeholder="Pesquisar"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-9 pr-8 bg-background"
            />
            {value && (
                <button
                    onClick={() => onChange("")}
                    className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <X className="h-3.5 w-3.5" />
                </button>
            )}
        </div>
    );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

interface PanelProps {
    title: string;
    items: TransferItem[];
    selected: Set<string>;
    search: string;
    onSearchChange: (v: string) => void;
    onToggle: (id: string) => void;
    onSelectAll: () => void;
}

function Panel({
    title,
    items,
    selected,
    search,
    onSearchChange,
    onToggle,
    onSelectAll,
}: PanelProps) {
    const filtered = useMemo(
        () =>
            items.filter((it) =>
                (it.label ?? "").toLowerCase().includes(search.toLowerCase())
            ),
        [items, search]
    );

    const allSelected =
        filtered.length > 0 && filtered.every((it) => selected.has(it.id));

    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: filtered.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 40, // altura aproximada de cada item
        overscan: 5,
    });

    return (
        <div className="flex-1 flex flex-col gap-2">
            <p className="text-sm font-semibold text-foreground px-0.5">{title}</p>

            <div className="flex flex-col gap-2 bg-muted/60 rounded-xl p-3">
                <SearchInput value={search} onChange={onSearchChange} />

                {/* Select All row */}
                <div
                    className="flex items-center gap-3 px-1 py-1.5 cursor-pointer select-none"
                    onClick={onSelectAll}
                >
                    <Checkbox
                        checked={allSelected}
                        onCheckedChange={onSelectAll}
                        onClick={(e: any) => e.stopPropagation()}
                    />
                    <span className="text-sm font-medium text-foreground">Selecionar Todos</span>
                </div>

                <Separator />

                {/* List */}
                <div className="bg-background rounded-lg overflow-hidden shadow-sm">
                    <div ref={parentRef} className="h-[280px] overflow-auto">
                        <div
                            style={{
                                height: `${rowVirtualizer.getTotalSize()}px`,
                                position: "relative",
                            }}
                        >
                            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                                const item = filtered[virtualRow.index];

                                return (
                                    <div
                                        key={item.id}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transform: `translateY(${virtualRow.start}px)`,
                                        }}
                                    >
                                        <label className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-muted/50">
                                            <Checkbox
                                                checked={selected.has(item.id)}
                                                onCheckedChange={() => onToggle(item.id)}
                                            />
                                            <span className="text-sm truncate">{item.label}</span>
                                        </label>
                                        <Separator className="opacity-50" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── TransferList ─────────────────────────────────────────────────────────────

export default function TransferList({
    initialLeft,
    initialRight = [],
    leftTitle = "",
    rightTitle = "",
    onMoveToRight,
    onMoveToLeft,
    onApply,
    onCancel,
}: TransferListProps) {
    const [left, setLeft] = useState<TransferItem[]>(initialLeft);
    const [right, setRight] = useState<TransferItem[]>(initialRight);

    const [leftSelected, setLeftSelected] = useState<Set<string>>(new Set());
    const [rightSelected, setRightSelected] = useState<Set<string>>(new Set());

    const [leftSearch, setLeftSearch] = useState("");
    const [rightSearch, setRightSearch] = useState("");

    const toggle = (
        id: string,
        selected: Set<string>,
        setSelected: (s: Set<string>) => void
    ) => {
        const next = new Set(selected);
        next.has(id) ? next.delete(id) : next.add(id);
        setSelected(next);
    };

    const selectAll = (
        items: TransferItem[],
        search: string,
        selected: Set<string>,
        setSelected: (s: Set<string>) => void
    ) => {
        const filtered = items.filter((it) =>
            it.label.toLowerCase().includes(search.toLowerCase())
        );
        const allChecked = filtered.every((it) => selected.has(it.id));
        const next = new Set(selected);
        if (allChecked) {
            filtered.forEach((it) => next.delete(it.id));
        } else {
            filtered.forEach((it) => next.add(it.id));
        }
        setSelected(next);
    };

    const moveRight = () => {
        const moving = left.filter((it) => leftSelected.has(it.id));
        if (!moving.length) return;
        setLeft(left.filter((it) => !leftSelected.has(it.id)));
        setRight([...right, ...moving]);
        setLeftSelected(new Set());
        onMoveToRight?.(moving);
    };

    const moveLeft = () => {
        const moving = right.filter((it) => rightSelected.has(it.id));
        if (!moving.length) return;
        setRight(right.filter((it) => !rightSelected.has(it.id)));
        setLeft([...left, ...moving]);
        setRightSelected(new Set());
        onMoveToLeft?.(moving);
    };

    useEffect(() => {
        setLeft(initialLeft);
    }, [initialLeft]);

    useEffect(() => {
        setRight(initialRight);
    }, [initialRight]);
    return (
        <div className="flex flex-col gap-6">
            {/* Panels + arrows */}
            <div className="flex items-start">
                <Panel
                    title={leftTitle}
                    items={left}
                    selected={leftSelected}
                    search={leftSearch}
                    onSearchChange={setLeftSearch}
                    onToggle={(id) => toggle(id, leftSelected, setLeftSelected)}
                    onSelectAll={() =>
                        selectAll(left, leftSearch, leftSelected, setLeftSelected)
                    }
                />

                {/* Arrow controls */}
                <div className="flex flex-col gap-2 items-center justify-center px-4 mt-8">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={moveLeft}
                        disabled={rightSelected.size === 0}
                        className="h-9 w-9 rounded-xl"
                        title="Move left"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={moveRight}
                        disabled={leftSelected.size === 0}
                        className="h-9 w-9 rounded-xl"
                        title="Move right"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>

                <Panel
                    title={rightTitle}
                    items={right}
                    selected={rightSelected}
                    search={rightSearch}
                    onSearchChange={setRightSearch}
                    onToggle={(id) => toggle(id, rightSelected, setRightSelected)}
                    onSelectAll={() =>
                        selectAll(right, rightSearch, rightSelected, setRightSelected)
                    }
                />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={onCancel} className="rounded-xl px-6">
                    Cancelar
                </Button>
                <Button onClick={() => onApply?.(left, right)} className="rounded-xl px-6">
                    Aplicar
                </Button>
            </div>
        </div>
    );
}
