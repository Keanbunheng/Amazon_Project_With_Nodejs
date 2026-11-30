import React, { useState, useMemo, useEffect } from 'react';
import {
  Tag,
  Switch,
  Button,
  Select,
  Modal,
  Form,
  Input,
  Drawer,
  Popconfirm,
  message,
  Tooltip,
  Divider,
  Segmented,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  FolderOutlined,
  FolderOpenOutlined,
  CheckCircleOutlined,
  StopOutlined,
  AppstoreOutlined,
  BranchesOutlined,
  ShoppingOutlined,
  ClockCircleOutlined,
  UnorderedListOutlined,
  ApartmentOutlined,
} from '@ant-design/icons';
import MainTableContainer from '../mainTableContainer/MainTableContainer';
// import { SAMPLE_CATEGORIES } from './categorySampleData';
import type {
  CategoryItem,
  CategoryFilterStatus,
  CategoryFilterType,
} from './categoryTypes';
import { fetchCategoriesPayload } from './categoryTypes';
import { useHomeStore } from '@/store/generalStore';

export function CategoriesPage() {
  const [data, setData] = useState<CategoryItem[]>([]);
  const [length, setLength] = useState<number>(0);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<CategoryFilterStatus>('all');
  const [typeFilter, setTypeFilter] = useState<CategoryFilterType>('all');
  const [parentFilter, setParentFilter] = useState<string>('all');
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Modals / Drawers state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(
    null,
  );
  const [viewingCategory, setViewingCategory] = useState<CategoryItem | null>(
    null,
  );
  const setLoading = useHomeStore((state) => state.setLoading);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  async function loadCategories(
    params: { page: number; limit: number },
    signal?: AbortSignal,
  ) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetchCategoriesPayload(params, signal);
      console.log('Test Show Data: ', res);

      if (!signal?.aborted) {
        setData(res?.data?.categories ?? []);
        setLength(res?.length ?? 0);
      }
    } catch (err) {
      if (!signal?.aborted) {
        setError(
          err instanceof Error ? err.message : 'Unable to load categories',
        );
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }
  useEffect(() => {
    const controller = new AbortController();

    void loadCategories(
      { page: currentPage, limit: pageSize },
      controller.signal,
    );

    return () => {
      controller.abort();
    };
  }, [currentPage, pageSize, setLoading]);
  // Tree view toggle (display as tree vs flat list)
  const [viewMode, setViewMode] = useState<'flat' | 'tree'>('flat');

  const [form] = Form.useForm();
  const [editForm] = Form.useForm();

  // Root / Main Categories for parent selector
  const rootCategories = useMemo(() => {
    return data.filter((c) => c.parentCategoryId === null);
  }, [data]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = data.length;
    const active = data.filter((c) => c.isActive).length;
    const inactive = total - active;
    const mainCount = data.filter((c) => c.parentCategoryId === null).length;
    const subCount = data.filter((c) => c.parentCategoryId !== null).length;
    return { total, active, inactive, mainCount, subCount };
  }, [data]);

  // Filtered dataset
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // 1. Search filter
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesName = item.categoryName.toLowerCase().includes(query);
        const matchesSlug = item.slug.toLowerCase().includes(query);
        const matchesDesc = (item.description || '')
          .toLowerCase()
          .includes(query);
        if (!matchesName && !matchesSlug && !matchesDesc) return false;
      }

      // 2. Status filter
      if (statusFilter === 'active' && !item.isActive) return false;
      if (statusFilter === 'inactive' && item.isActive) return false;

      // 3. Type filter
      if (typeFilter === 'main' && item.parentCategoryId !== null) return false;
      if (typeFilter === 'sub' && item.parentCategoryId === null) return false;

      // 4. Parent category filter
      if (parentFilter !== 'all') {
        const parentId = Number(parentFilter);
        if (item.parentCategoryId !== parentId) return false;
      }

      return true;
    });
  }, [data, search, statusFilter, typeFilter, parentFilter]);

  // Tree data representation
  const treeData = useMemo(() => {
    if (viewMode !== 'tree') return filteredData;

    // Build hierarchical tree from root categories
    return rootCategories.map((root) => {
      const children = data.filter((c) => c.parentCategoryId === root.id);
      return {
        ...root,
        children: children.length > 0 ? children : undefined,
      };
    });
  }, [viewMode, filteredData, rootCategories, data]);

  const hasActiveFilters =
    statusFilter !== 'all' ||
    typeFilter !== 'all' ||
    parentFilter !== 'all' ||
    Boolean(search.trim());

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setTypeFilter('all');
    setParentFilter('all');
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      message.success('Categories list refreshed.');
    }, 400);
  };

  const handleExport = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['ID,Category Name,Slug,Parent Category,Active,Products Count,Created At']
        .concat(
          filteredData.map(
            (c) =>
              `"${c.id}","${c.categoryName}","${c.slug}","${c.parentName || 'None'}","${
                c.isActive
              }","${c.productCount || 0}","${c.createdAt}"`,
          ),
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `categories_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('Categories exported successfully.');
  };

  // Status toggle handler
  const handleToggleStatus = (id: number, currentStatus: boolean) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              isActive: !currentStatus,
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
    message.success(
      `Category ${!currentStatus ? 'activated' : 'deactivated'}.`,
    );
  };

  // Delete category handler
  const handleDeleteCategory = (id: number) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    setSelectedRowKeys((prev) => prev.filter((key) => key !== id));
    message.success('Category deleted successfully.');
  };

  // Bulk actions
  const handleBulkActivate = () => {
    setData((prev) =>
      prev.map((item) =>
        selectedRowKeys.includes(item.id)
          ? { ...item, isActive: true, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    message.success(`Activated ${selectedRowKeys.length} categories.`);
    setSelectedRowKeys([]);
  };

  const handleBulkDeactivate = () => {
    setData((prev) =>
      prev.map((item) =>
        selectedRowKeys.includes(item.id)
          ? { ...item, isActive: false, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    message.success(`Deactivated ${selectedRowKeys.length} categories.`);
    setSelectedRowKeys([]);
  };

  const handleBulkDelete = () => {
    setData((prev) =>
      prev.filter((item) => !selectedRowKeys.includes(item.id)),
    );
    message.success(`Deleted ${selectedRowKeys.length} categories.`);
    setSelectedRowKeys([]);
  };

  // Add Category Submit
  const handleAddSubmit = (values: any) => {
    const parentId = values.parentCategoryId
      ? Number(values.parentCategoryId)
      : null;
    const parentCat = parentId ? data.find((c) => c.id === parentId) : null;
    const slug =
      values.slug ||
      values.categoryName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const newCategory: CategoryItem = {
      id: Math.max(...data.map((c) => c.id), 0) + 1,
      parentCategoryId: parentId,
      categoryName: values.categoryName.trim(),
      slug,
      description: values.description?.trim() || null,
      isActive: values.isActive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      parentName: parentCat ? parentCat.categoryName : null,
      productCount: 0,
      subcategoriesCount: 0,
    };

    setData((prev) => [newCategory, ...prev]);
    message.success('Category added successfully.');
    setIsAddModalOpen(false);
    form.resetFields();
  };

  // Edit Category Submit
  const handleEditSubmit = (values: any) => {
    if (!editingCategory) return;
    const parentId = values.parentCategoryId
      ? Number(values.parentCategoryId)
      : null;
    const parentCat = parentId ? data.find((c) => c.id === parentId) : null;

    setData((prev) =>
      prev.map((item) =>
        item.id === editingCategory.id
          ? {
              ...item,
              categoryName: values.categoryName.trim(),
              slug: values.slug?.trim() || item.slug,
              parentCategoryId: parentId,
              parentName: parentCat ? parentCat.categoryName : null,
              description: values.description?.trim() || null,
              isActive: values.isActive,
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
    message.success('Category updated successfully.');
    setIsEditModalOpen(false);
    setEditingCategory(null);
  };

  // Table Columns Definition
  const columns: ColumnsType<CategoryItem> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
      align: 'center',
      render: (val: number) => (
        <span className="font-mono text-xs font-bold text-slate-500">
          #{val}
        </span>
      ),
    },
    {
      title: 'Category Details',
      dataIndex: 'categoryName',
      key: 'categoryName',
      width: 280,
      render: (name: string, record: CategoryItem) => {
        const isMain = record.parentCategoryId === null;
        return (
          <div className="flex items-center gap-3 py-1">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-2xs ${
                isMain
                  ? 'bg-amber-50 text-amber-600 border border-amber-200'
                  : 'bg-sky-50 text-sky-600 border border-sky-200'
              }`}
            >
              {isMain ? (
                <FolderOpenOutlined className="text-xl" />
              ) : (
                <FolderOutlined className="text-xl" />
              )}
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm md:text-base hover:text-sky-600 transition-colors leading-tight">
                {name}
              </div>
              <div className="text-xs font-mono text-slate-400 mt-0.5">
                /{record.slug}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Level & Taxonomy',
      dataIndex: 'parentCategoryId',
      key: 'parentCategoryId',
      width: 190,
      render: (parentId: number | null, record: CategoryItem) => {
        if (parentId === null) {
          return (
            <Tag
              color="gold"
              className="custom-tag-badge border-amber-200 shadow-2xs"
            >
              <AppstoreOutlined /> Main Category
            </Tag>
          );
        }
        return (
          <div className="flex items-center gap-1.5 text-xs">
            <BranchesOutlined className="text-slate-400 shrink-0" />
            <span className="text-slate-500 font-medium shrink-0">Sub of:</span>
            <Tag
              color="cyan"
              className="custom-tag-badge border-cyan-200 shadow-2xs"
            >
              {record.parentName || `Parent #${parentId}`}
            </Tag>
          </div>
        );
      },
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      width: 260,
      render: (desc: string | null) => (
        <Tooltip title={desc || 'No description provided'}>
          <span className="text-xs md:text-sm text-slate-600 leading-normal block truncate">
            {desc || (
              <span className="italic text-slate-300">No description</span>
            )}
          </span>
        </Tooltip>
      ),
    },
    {
      title: 'Products',
      dataIndex: 'productCount',
      key: 'productCount',
      width: 120,
      align: 'center',
      render: (count: number = 0) => (
        <Tag
          className="custom-tag-badge rounded-full border-0 inline-flex items-center shadow-2xs"
          style={{
            backgroundColor:
              count > 30 ? '#ecfdf5' : count > 0 ? '#eff6ff' : '#f1f5f9',
            color: count > 30 ? '#059669' : count > 0 ? '#2563eb' : '#64748b',
          }}
        >
          <ShoppingOutlined className="text-sm" />
          <span>{count} items</span>
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 110,
      align: 'center',
      render: (isActive: boolean, record: CategoryItem) => (
        <Tooltip title={isActive ? 'Click to deactivate' : 'Click to activate'}>
          <Switch
            checked={isActive}
            checkedChildren={<CheckCircleOutlined className="text-xs" />}
            unCheckedChildren={<StopOutlined className="text-xs" />}
            onChange={() => handleToggleStatus(record.id, isActive)}
            className={isActive ? 'bg-emerald-500' : 'bg-slate-300'}
          />
        </Tooltip>
      ),
    },
    {
      title: 'Updated Date',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 130,
      render: (dateStr: string) => {
        const d = new Date(dateStr);
        return (
          <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
            <ClockCircleOutlined className="text-slate-400 text-xs" />
            <span>
              {d.toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        );
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 130,
      align: 'center',
      fixed: 'right',
      render: (_: any, record: CategoryItem) => (
        <div className="flex items-center justify-center gap-1">
          <Tooltip title="View Details">
            <Button
              type="text"
              size="small"
              className="h-8 w-8 p-0 flex items-center justify-center rounded-lg hover:bg-sky-50 transition-colors"
              icon={
                <EyeOutlined className="text-base text-slate-500 hover:text-sky-600" />
              }
              onClick={() => setViewingCategory(record)}
            />
          </Tooltip>
          <Tooltip title="Edit Category">
            <Button
              type="text"
              size="small"
              className="h-8 w-8 p-0 flex items-center justify-center rounded-lg hover:bg-amber-50 transition-colors"
              icon={
                <EditOutlined className="text-base text-slate-500 hover:text-amber-600" />
              }
              onClick={() => {
                setEditingCategory(record);
                editForm.setFieldsValue({
                  categoryName: record.categoryName,
                  slug: record.slug,
                  parentCategoryId: record.parentCategoryId,
                  description: record.description,
                  isActive: record.isActive,
                });
                setIsEditModalOpen(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Popconfirm
              title={<span className="text-sm font-bold">Delete Category</span>}
              description={
                <span className="text-xs text-slate-600">
                  Delete "{record.categoryName}"?
                </span>
              }
              onConfirm={() => handleDeleteCategory(record.id)}
              okText="Yes, Delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true, size: 'small' }}
              cancelButtonProps={{ size: 'small' }}
            >
              <Button
                type="text"
                size="small"
                danger
                className="h-8 w-8 p-0 flex items-center justify-center rounded-lg hover:bg-rose-50 transition-colors"
                icon={
                  <DeleteOutlined className="text-base hover:text-rose-600" />
                }
              />
            </Popconfirm>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full">
      <MainTableContainer<CategoryItem>
        title="Category Management"
        subtitle="Manage product categories, taxonomies, and hierarchical subcategories across the catalog."
        badge={filteredData.length}
        primaryAction={{
          label: 'Add Category',
          icon: <PlusOutlined className="text-sm" />,
          onClick: () => {
            form.resetFields();
            form.setFieldsValue({ isActive: true });
            setIsAddModalOpen(true);
          },
        }}
        // 1. KPI Statistics summary cards (clean, compact & elevated)
        statsSlot={
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 w-full">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-2xs font-bold text-slate-400 uppercase tracking-wider m-0">
                  Total Categories
                </p>
                <h3 className="text-2xl font-extrabold text-slate-900 m-0 mt-1 tracking-tight">
                  {stats.total}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-lg border border-sky-100 shadow-2xs">
                <FolderOpenOutlined />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-2xs font-bold text-slate-400 uppercase tracking-wider m-0">
                  Active Categories
                </p>
                <h3 className="text-2xl font-extrabold text-emerald-600 m-0 mt-1 tracking-tight">
                  {stats.active}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg border border-emerald-100 shadow-2xs">
                <CheckCircleOutlined />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-2xs font-bold text-slate-400 uppercase tracking-wider m-0">
                  Main Categories
                </p>
                <h3 className="text-2xl font-extrabold text-amber-600 m-0 mt-1 tracking-tight">
                  {stats.mainCount}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-lg border border-amber-100 shadow-2xs">
                <AppstoreOutlined />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-2xs font-bold text-slate-400 uppercase tracking-wider m-0">
                  Subcategories
                </p>
                <h3 className="text-2xl font-extrabold text-indigo-600 m-0 mt-1 tracking-tight">
                  {stats.subCount}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg border border-indigo-100 shadow-2xs">
                <BranchesOutlined />
              </div>
            </div>
          </div>
        }
        // 2. Search Box
        showSearch={true}
        searchPlaceholder="Search category name, slug, or keywords..."
        searchValue={search}
        onSearchChange={setSearch}
        // 3. Filters
        showFilterToggle={true}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        filterSlot={
          <>
            {/* Status Filter */}
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <span className="font-semibold text-slate-600">Status:</span>
              <Select
                value={statusFilter}
                onChange={(val) => setStatusFilter(val)}
                className="custom-select-control w-36"
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                ]}
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <span className="font-semibold text-slate-600">Type:</span>
              <Select
                value={typeFilter}
                onChange={(val) => setTypeFilter(val)}
                className="custom-select-control w-44"
                options={[
                  { value: 'all', label: 'All Types' },
                  { value: 'main', label: 'Main Categories' },
                  { value: 'sub', label: 'Subcategories' },
                ]}
              />
            </div>

            {/* Parent Category Filter */}
            <div className="flex items-center gap-2 text-xs text-slate-700">
              <span className="font-semibold text-slate-600">Parent:</span>
              <Select
                value={parentFilter}
                onChange={(val) => setParentFilter(val)}
                className="custom-select-control w-52"
                options={[
                  { value: 'all', label: 'All Parents' },
                  ...rootCategories.map((rc) => ({
                    value: String(rc.id),
                    label: rc.categoryName,
                  })),
                ]}
              />
            </div>
          </>
        }
        // 4. View Mode Segmented Control (Smooth, clean & interactive)
        customToolsSlot={
          <Segmented
            value={viewMode}
            onChange={(val) => setViewMode(val as 'flat' | 'tree')}
            options={[
              {
                label: 'Flat View',
                value: 'flat',
                icon: <UnorderedListOutlined />,
              },
              {
                label: 'Tree View',
                value: 'tree',
                icon: <ApartmentOutlined />,
              },
            ]}
            className="border border-slate-200 bg-slate-100 font-medium"
          />
        }
        // 5. Refresh & Export
        showRefresh={true}
        loading={refreshing}
        onRefresh={handleRefresh}
        exportAction={{
          label: 'Export CSV',
          onClick: handleExport,
        }}
        // 6. Bulk Selection & Actions
        selectedRowKeys={selectedRowKeys}
        onClearSelection={() => setSelectedRowKeys([])}
        rowSelection={{
          selectedRowKeys,
          onChange: (newKeys) => setSelectedRowKeys(newKeys),
        }}
        bulkActions={
          <>
            <Button
              size="small"
              onClick={handleBulkActivate}
              className="custom-btn-control px-3 bg-white text-emerald-600 border-emerald-300 hover:bg-emerald-50 text-xs"
            >
              Activate
            </Button>
            <Button
              size="small"
              onClick={handleBulkDeactivate}
              className="custom-btn-control px-3 bg-white text-amber-600 border-amber-300 hover:bg-amber-50 text-xs"
            >
              Deactivate
            </Button>
            <Popconfirm
              title={<span className="text-sm font-bold">Delete Selected</span>}
              description={
                <span className="text-xs text-slate-600">
                  Delete {selectedRowKeys.length} selected categories?
                </span>
              }
              onConfirm={handleBulkDelete}
              okButtonProps={{ danger: true, size: 'small' }}
              cancelButtonProps={{ size: 'small' }}
            >
              <Button
                size="small"
                danger
                className="custom-btn-control px-3 text-xs"
              >
                Delete
              </Button>
            </Popconfirm>
          </>
        }
        // 7. Table Configuration
        columns={columns}
        dataSource={treeData}
        rowKey="id"
        size="middle"
        pagination={{
          current: currentPage,
          pageSize,
          total: length,
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '20'],
          showTotal: (total, range) =>
            total === 0
              ? 'Showing 0 records'
              : `Showing ${range[0]}-${range[1]} of ${total} records`,
          onChange: (nextPage, nextPageSize) => {
            setCurrentPage(nextPageSize !== pageSize ? 1 : nextPage);
            setPageSize(nextPageSize);
          },
        }}
      />

      {/* --- ADD CATEGORY MODAL --- */}
      <Modal
        title={
          <div className="flex items-center gap-2.5 py-1">
            <div className="p-2 rounded-lg bg-sky-50 text-sky-600 text-base">
              <PlusOutlined />
            </div>
            <span className="font-bold text-slate-900 text-lg">
              Add New Category
            </span>
          </div>
        }
        open={isAddModalOpen}
        onCancel={() => setIsAddModalOpen(false)}
        footer={null}
        destroyOnClose
        centered
        width={560}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddSubmit}
          initialValues={{ isActive: true }}
          className="mt-4 space-y-3"
        >
          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Category Name
              </span>
            }
            name="categoryName"
            rules={[
              { required: true, message: 'Please enter category name' },
              { max: 150, message: 'Maximum 150 characters' },
            ]}
          >
            <Input
              placeholder="e.g. Smart Home"
              className="custom-input-control text-sm"
              onChange={(e) => {
                const autoSlug = e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '');
                form.setFieldsValue({ slug: autoSlug });
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Slug (URL identifier)
              </span>
            }
            name="slug"
            rules={[{ required: true, message: 'Please provide slug' }]}
            extra={
              <span className="text-xs text-slate-500">
                Auto-generated from name. Must be unique.
              </span>
            }
          >
            <Input
              placeholder="smart-home"
              prefix={<span className="text-slate-400 text-sm">/</span>}
              className="custom-input-control text-sm"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Parent Category
              </span>
            }
            name="parentCategoryId"
            extra={
              <span className="text-xs text-slate-500">
                Leave empty to create a top-level Main Category
              </span>
            }
          >
            <Select
              allowClear
              placeholder="Select parent category (optional)"
              className="custom-select-control w-full"
              options={rootCategories.map((rc) => ({
                value: rc.id,
                label: `${rc.categoryName} (#${rc.id})`,
              }))}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Description
              </span>
            }
            name="description"
          >
            <Input.TextArea
              rows={3}
              placeholder="Describe what products belong in this category..."
              className="rounded-lg text-sm p-2.5 border-slate-300"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Initial Status
              </span>
            }
            name="isActive"
            valuePropName="checked"
          >
            <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
          </Form.Item>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button
              onClick={() => setIsAddModalOpen(false)}
              className="custom-btn-control px-4 text-sm font-medium"
            >
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              className="custom-btn-control px-5 text-sm font-semibold bg-sky-600"
            >
              Create Category
            </Button>
          </div>
        </Form>
      </Modal>

      {/* --- EDIT CATEGORY MODAL --- */}
      <Modal
        title={
          <div className="flex items-center gap-2.5 py-1">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600 text-base">
              <EditOutlined />
            </div>
            <span className="font-bold text-slate-900 text-lg">
              Edit Category: {editingCategory?.categoryName}
            </span>
          </div>
        }
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          setEditingCategory(null);
        }}
        footer={null}
        destroyOnClose
        centered
        width={560}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditSubmit}
          className="mt-4 space-y-3"
        >
          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Category Name
              </span>
            }
            name="categoryName"
            rules={[{ required: true, message: 'Please enter category name' }]}
          >
            <Input className="custom-input-control text-sm" />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">Slug</span>
            }
            name="slug"
            rules={[{ required: true, message: 'Please provide slug' }]}
          >
            <Input
              prefix={<span className="text-slate-400 text-sm">/</span>}
              className="custom-input-control text-sm"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Parent Category
              </span>
            }
            name="parentCategoryId"
          >
            <Select
              allowClear
              placeholder="None (Top Level Category)"
              className="custom-select-control w-full"
              options={rootCategories
                .filter((rc) => rc.id !== editingCategory?.id)
                .map((rc) => ({
                  value: rc.id,
                  label: `${rc.categoryName} (#${rc.id})`,
                }))}
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Description
              </span>
            }
            name="description"
          >
            <Input.TextArea
              rows={3}
              className="rounded-lg text-sm p-2.5 border-slate-300"
            />
          </Form.Item>

          <Form.Item
            label={
              <span className="font-semibold text-slate-800 text-sm">
                Status
              </span>
            }
            name="isActive"
            valuePropName="checked"
          >
            <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
          </Form.Item>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button
              className="custom-btn-control px-4 text-sm font-medium"
              onClick={() => {
                setIsEditModalOpen(false);
                setEditingCategory(null);
              }}
            >
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              className="custom-btn-control px-5 text-sm font-semibold bg-sky-600"
            >
              Save Changes
            </Button>
          </div>
        </Form>
      </Modal>

      {/* --- VIEW CATEGORY DRAWER --- */}
      <Drawer
        title={
          <div className="flex items-center gap-2.5">
            <FolderOpenOutlined className="text-sky-600 text-xl" />
            <span className="font-bold text-slate-900 text-lg">
              Category Details
            </span>
          </div>
        }
        placement="right"
        width={440}
        onClose={() => setViewingCategory(null)}
        open={Boolean(viewingCategory)}
      >
        {viewingCategory && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-slate-400">
                  ID: #{viewingCategory.id}
                </span>
                <Tag
                  color={viewingCategory.isActive ? 'green' : 'red'}
                  className="custom-tag-badge"
                >
                  {viewingCategory.isActive ? 'Active' : 'Inactive'}
                </Tag>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-2 m-0">
                {viewingCategory.categoryName}
              </h2>
              <p className="text-xs font-mono text-sky-600 mt-0.5 m-0 font-medium">
                /{viewingCategory.slug}
              </p>
            </div>

            <div>
              <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">
                Hierarchy & Classification
              </span>
              <div className="mt-1.5 p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between shadow-2xs">
                <span className="text-slate-600 font-medium text-xs">Type</span>
                <span className="font-bold text-slate-800 text-sm">
                  {viewingCategory.parentCategoryId === null
                    ? 'Main Category'
                    : 'Subcategory'}
                </span>
              </div>
              {viewingCategory.parentName && (
                <div className="mt-1.5 p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between shadow-2xs">
                  <span className="text-slate-600 font-medium text-xs">
                    Parent Category
                  </span>
                  <Tag color="cyan" className="custom-tag-badge">
                    {viewingCategory.parentName}
                  </Tag>
                </div>
              )}
            </div>

            <div>
              <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">
                Catalog Statistics
              </span>
              <div className="mt-1.5 p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between shadow-2xs">
                <span className="text-slate-600 font-medium text-xs">
                  Assigned Products
                </span>
                <span className="font-bold text-slate-800 text-sm">
                  {viewingCategory.productCount ?? 0}
                </span>
              </div>
              {viewingCategory.subcategoriesCount !== undefined &&
                viewingCategory.subcategoriesCount > 0 && (
                  <div className="mt-1.5 p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between shadow-2xs">
                    <span className="text-slate-600 font-medium text-xs">
                      Subcategories
                    </span>
                    <span className="font-bold text-indigo-600 text-sm">
                      {viewingCategory.subcategoriesCount}
                    </span>
                  </div>
                )}
            </div>

            <div>
              <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">
                Description
              </span>
              <p className="mt-1.5 p-3 bg-slate-50 rounded-lg text-slate-700 text-xs leading-relaxed border border-slate-200">
                {viewingCategory.description || 'No description provided.'}
              </p>
            </div>

            <Divider className="my-1.5" />

            <div className="text-2xs text-slate-500 space-y-1 font-medium">
              <div>
                Created At:{' '}
                {new Date(viewingCategory.createdAt).toLocaleString()}
              </div>
              <div>
                Last Updated:{' '}
                {new Date(viewingCategory.updatedAt).toLocaleString()}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

export default CategoriesPage;
