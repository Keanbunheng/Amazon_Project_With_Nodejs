import React, { useState } from 'react';
import {
  Table,
  Input,
  Button,
  Badge,
  Tooltip,
  Dropdown,
  ConfigProvider,
} from 'antd';
import type { TableProps, TablePaginationConfig } from 'antd';
import type {
  ColumnsType,
  TableRowSelection,
  ExpandableConfig,
} from 'antd/es/table/interface';
import {
  SearchOutlined,
  ReloadOutlined,
  FilterOutlined,
  DownloadOutlined,
  PlusOutlined,
  CloseCircleOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import './MainTableStyle.css';
import ActionButton from '@/components/productManagement/tableFeatures/ActionButton';

export interface PrimaryActionConfig {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  danger?: boolean;
}

export interface MainTableContainerProps<T extends object = any> {
  /** Page or Section Title */
  title?: React.ReactNode;
  /** Subtitle or brief description */
  subtitle?: React.ReactNode;
  /** Pill/badge count next to the title */
  badge?: React.ReactNode | number;
  /** Extra buttons or slots placed in top right corner */
  headerExtra?: React.ReactNode;
  /** Standard Primary call-to-action button (e.g. "+ Add New") */
  primaryAction?: PrimaryActionConfig;

  /** Slot for summary metrics / KPI cards above the table */
  statsSlot?: React.ReactNode;

  /** Search box control */
  showSearch?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onSearch?: (val: string) => void;

  /** Filter slot & controls */
  showFilterToggle?: boolean;
  filterSlot?: React.ReactNode;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;

  /** Refresh & Export Actions */
  showRefresh?: boolean;
  loading?: boolean;
  onRefresh?: () => void;
  exportAction?: {
    label?: string;
    onClick: () => void;
    loading?: boolean;
  };
  customToolsSlot?: React.ReactNode;

  /** Column Visibility toggle support */
  enableColumnToggle?: boolean;

  /** Bulk Selection Toolbar */
  selectedRowKeys?: React.Key[];
  onClearSelection?: () => void;
  bulkActions?: React.ReactNode;

  /** Table Core Props */
  columns: ColumnsType<T>;
  dataSource: T[];
  rowKey?: string | ((record: T) => string | number);
  pagination?: TablePaginationConfig | false;
  rowSelection?: TableRowSelection<T>;
  expandable?: ExpandableConfig<T>;
  scroll?: TableProps<T>['scroll'];
  bordered?: boolean;
  size?: 'large' | 'middle' | 'small';
  onChange?: TableProps<T>['onChange'];
  onRow?: TableProps<T>['onRow'];

  /** Custom Extensible Slots */
  topSlot?: React.ReactNode;
  bottomSlot?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function MainTableContainer<T extends object = any>({
  title,
  subtitle,
  badge,
  headerExtra,
  primaryAction,
  statsSlot,
  showSearch = true,
  searchPlaceholder = 'Search records...',
  searchValue,
  onSearchChange,
  onSearch,
  showFilterToggle = true,
  filterSlot,
  hasActiveFilters = false,
  onResetFilters,
  showRefresh = true,
  loading = false,
  onRefresh,
  exportAction,
  customToolsSlot,
  enableColumnToggle = true,
  selectedRowKeys = [],
  onClearSelection,
  bulkActions,
  columns,
  dataSource,
  rowKey = 'id',
  pagination,
  rowSelection,
  expandable,
  scroll = { x: 1000 },
  bordered = false,
  size = 'middle',
  onChange,
  onRow,
  topSlot,
  bottomSlot,
  className = '',
  style,
}: MainTableContainerProps<T>) {
  const [internalFiltersVisible, setInternalFiltersVisible] =
    useState<boolean>(true);
  const [hiddenColumnKeys, setHiddenColumnKeys] = useState<
    Record<string, boolean>
  >({});

  // Column visibility toggling
  const visibleColumns = React.useMemo(() => {
    if (!enableColumnToggle) return columns;
    return columns.filter((col, idx) => {
      const key = String(col.key ?? (col as any).dataIndex ?? idx);
      return !hiddenColumnKeys[key];
    });
  }, [columns, hiddenColumnKeys, enableColumnToggle]);

  const columnMenuItems = React.useMemo(() => {
    return columns.map((col, idx) => {
      const key = String(col.key ?? (col as any).dataIndex ?? idx);
      const isVisible = !hiddenColumnKeys[key];
      const titleLabel =
        typeof col.title === 'string'
          ? col.title
          : typeof (col as any).titleText === 'string'
            ? (col as any).titleText
            : `Column ${idx + 1}`;

      return {
        key,
        label: (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setHiddenColumnKeys((prev) => ({
                ...prev,
                [key]: !prev[key],
              }));
            }}
            className="flex items-center gap-2.5 py-1 px-1 text-sm text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={isVisible}
              onChange={() => {}}
              className="w-4 h-4 rounded text-blue-600 focus:ring-0 cursor-pointer"
            />
            <span className="truncate max-w-[180px] font-medium">
              {titleLabel}
            </span>
          </div>
        ),
      };
    });
  }, [columns, hiddenColumnKeys]);

  const hasSelection = selectedRowKeys.length > 0;

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 14,
          colorPrimary: '#0284c7',
          borderRadius: 10,
          fontFamily: "'Geist Variable', Arial, sans-serif",
        },
        components: {
          Table: {
            fontSize: 14,
            headerBg: '#f8fafc',
            headerColor: '#334155',
            cellPaddingBlock: 12,
            cellPaddingInline: 16,
          },
          Select: {
            controlHeight: 38,
            fontSize: 13,
            borderRadius: 8,
          },
          Input: {
            controlHeight: 38,
            fontSize: 14,
            borderRadius: 8,
          },
          Button: {
            controlHeight: 38,
            fontSize: 14,
            borderRadius: 8,
          },
          Tag: {
            fontSize: 12,
            lineHeight: 20,
            borderRadiusSM: 6,
          },
        },
      }}
    >
      <div
        className={`flex flex-col gap-4 w-full bg-[#f8fafc] p-4 md:p-6 rounded-2xl border border-slate-200/90 shadow-xs ${className}`}
        style={style}
      >
        {/* 1. Header Section */}
        {(title || subtitle || primaryAction || headerExtra) && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                {title && (
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 m-0">
                    {title}
                  </h1>
                )}
                {badge !== undefined && (
                  <Badge
                    count={badge}
                    overflowCount={9999}
                    style={{
                      backgroundColor: '#e0f2fe',
                      color: '#0369a1',
                      fontWeight: 700,
                      fontSize: '12px',
                      borderRadius: '8px',
                      boxShadow: 'none',
                      border: '1px solid #bae6fd',
                      padding: '1px 8px',
                      height: 'auto',
                    }}
                  />
                )}
              </div>
              {subtitle && (
                <p className="text-xs md:text-sm text-slate-500 mt-1 m-0 leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {headerExtra}
              {primaryAction && (
                <Button
                  type={primaryAction.type || 'primary'}
                  danger={primaryAction.danger}
                  icon={primaryAction.icon || <PlusOutlined />}
                  onClick={primaryAction.onClick}
                  disabled={primaryAction.disabled}
                  className="custom-btn-control px-4 font-semibold shadow-xs"
                  style={{
                    backgroundColor:
                      primaryAction.type === 'primary' && !primaryAction.danger
                        ? '#0284c7'
                        : undefined,
                    borderColor:
                      primaryAction.type === 'primary' && !primaryAction.danger
                        ? '#0284c7'
                        : undefined,
                  }}
                >
                  {primaryAction.label}
                </Button>
              )}
            </div>
          </div>
        )}

        {/* 2. Top Stats Slot (KPI / Overview metrics) */}
        {statsSlot && <div className="w-full">{statsSlot}</div>}

        {/* 3. Top Slot */}
        {topSlot && <div className="w-full">{topSlot}</div>}

        {/* 4. Controls & Filters Bar */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Left: Search input */}
            <div className="flex items-center gap-2.5 flex-1 max-w-xl">
              {showSearch && (
                <Input
                  placeholder={searchPlaceholder}
                  prefix={
                    <SearchOutlined className="text-slate-400 text-base mr-1" />
                  }
                  allowClear
                  value={searchValue}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  onPressEnter={(e) =>
                    onSearch?.((e.target as HTMLInputElement).value)
                  }
                  className="custom-input-control border-slate-300 hover:border-sky-500 focus:border-sky-500 shadow-2xs px-3.5"
                />
              )}

              {filterSlot && showFilterToggle && (
                <Tooltip
                  title={
                    internalFiltersVisible
                      ? 'Collapse filters'
                      : 'Expand filters'
                  }
                >
                  <Button
                    onClick={() =>
                      setInternalFiltersVisible(!internalFiltersVisible)
                    }
                    icon={<FilterOutlined className="text-sm" />}
                    className={`custom-btn-control px-3.5 border-slate-300 transition-all font-medium ${
                      hasActiveFilters
                        ? 'border-sky-500 text-sky-600 bg-sky-50 font-semibold shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <span>Filters</span>
                    {hasActiveFilters && (
                      <span className="ml-1.5 w-2 h-2 rounded-full bg-sky-500 inline-block" />
                    )}
                  </Button>
                </Tooltip>
              )}

              {hasActiveFilters && onResetFilters && (
                <Button
                  type="text"
                  danger
                  icon={<CloseCircleOutlined className="text-xs" />}
                  onClick={onResetFilters}
                  className="text-xs font-semibold px-2 h-9"
                >
                  Clear
                </Button>
              )}
            </div>

            {/* Right: Actions (Refresh, Columns, Export, Custom) */}
            <div className="flex items-center gap-2 self-end lg:self-center">
              {customToolsSlot}

              {enableColumnToggle && (
                <Dropdown
                  menu={{ items: columnMenuItems }}
                  trigger={['click']}
                  placement="bottomRight"
                >
                  <span className="inline-flex">
                    <ActionButton
                      title="Toggle Columns"
                      icon={<EyeOutlined className="text-sm" />}
                      buttonClassName="inline-flex items-center justify-center gap-2 h-[38px] px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:border-sky-500 hover:text-slate-900 transition-colors cursor-pointer"
                      spanClassName="hidden sm:inline"
                      spanContent="Columns"
                    />
                  </span>
                </Dropdown>
              )}

              {exportAction && (
                <ActionButton
                  title="Export table data"
                  icon={<DownloadOutlined className="text-sm" />}
                  loading={exportAction.loading}
                  onClick={exportAction.onClick}
                  buttonClassName="inline-flex items-center justify-center gap-2 h-[38px] px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:border-sky-500 hover:text-sky-600 transition-colors disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  spanClassName="hidden sm:inline"
                  spanContent={exportAction.label || 'Export CSV'}
                />
              )}

              {showRefresh && (
                <ActionButton
                  title="Refresh data"
                  icon={<ReloadOutlined spin={loading} className="text-sm" />}
                  disabled={loading}
                  onClick={onRefresh}
                  buttonClassName="inline-flex items-center justify-center h-[38px] w-[38px] p-0 rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-sky-500 hover:text-sky-600 transition-colors disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                />
              )}
            </div>
          </div>

          {/* Expandable Custom Filter Row */}
          {filterSlot && internalFiltersVisible && (
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
              {filterSlot}
            </div>
          )}
        </div>

        {/* 5. Bulk Action Strip (appears when rows are selected) */}
        {hasSelection && (
          <div className="flex items-center justify-between px-5 py-3 bg-sky-50 border border-sky-200 rounded-xl text-sky-950 shadow-xs animate-fadeIn">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold">
                {selectedRowKeys.length}{' '}
                {selectedRowKeys.length === 1 ? 'record' : 'records'} selected
              </span>
              {onClearSelection && (
                <Button
                  type="link"
                  onClick={onClearSelection}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 p-0"
                >
                  Deselect all
                </Button>
              )}
            </div>
            {bulkActions && (
              <div className="flex items-center gap-2.5">{bulkActions}</div>
            )}
          </div>
        )}

        {/* 6. Main Data Table Container */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <Table<T>
            className="custom-management-table"
            columns={visibleColumns}
            dataSource={dataSource}
            rowKey={rowKey}
            loading={loading}
            pagination={
              pagination === false
                ? false
                : {
                    pageSize: 10,
                    showSizeChanger: true,
                    placement: ['topEnd'],
                    pageSizeOptions: ['5', '10', '20', '50'],
                    showTotal: (total, range) => (
                      <span className="text-xs font-medium text-slate-500">
                        Showing {range[0]}-{range[1]} of {total} records
                      </span>
                    ),
                    ...pagination,
                  }
            }
            rowSelection={rowSelection}
            expandable={expandable}
            scroll={scroll}
            bordered={bordered}
            size={size}
            onChange={onChange}
            onRow={onRow}
          />
        </div>

        {/* 7. Bottom Slot */}
        {bottomSlot && <div className="w-full">{bottomSlot}</div>}
      </div>
    </ConfigProvider>
  );
}

export default MainTableContainer;
