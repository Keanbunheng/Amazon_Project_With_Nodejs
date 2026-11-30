import React, { useEffect, useState } from "react";
import { request } from "../../Utils/request.ts";
import { Flex, message, Space, Table } from "antd";
import type { TableProps } from "antd";

interface ProductItems {
  key: string;
  product_item_id: number;
  item_name: string;
  image: string;
  unit_price: string;
  quantity: number;
}

const columns: TableProps<ProductItems>["columns"] = [
  {
    title: "Item ID",
    dataIndex: "product_item_id",
    key: "product_item_id",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Item Name",
    dataIndex: "item_name",
    key: "item_name",
  },
  {
    title: "Image",
    dataIndex: "image",
    key: "image",
    render: (text: string) => {
      return (
        <img
          src={text}
          alt="Product"
          style={{ width: "50px", height: "50px", objectFit: "cover" }}
        />
      );
    },
  },
  {
    title: "Unit Prices",
    key: "unit_price",
    dataIndex: "unit_price",
  },
  {
    title: "Quantity",
    key: "quantity",
    dataIndex: "quantity",
  },
  {
    title: "Action",
    key: "action",
    render: (_, record) => (
      <Space size="medium">
        <a>Invite {record.item_name}</a>
        <a>Delete</a>
      </Space>
    ),
  },
];

const HomePage = () => {
  const [test, setTest] = useState<ProductItems[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const data = {
        database: "mysql",
        table: "product_items",
      };
      const res = await request("fetchdatafromtable", "GET", data);
      console.log(res);
      if (res.status != 200) {
        message.error("Error");
        return;
      }
      const formattedData: ProductItems[] =
        res?.list?.map((ele: any) => ({
          key: String(ele.item_name) + String(ele.product_item_id),
          product_item_id: Number(ele.product_item_id),
          item_name: ele.item_name,
          image: ele.image,
          unit_price: ele.unit_price,
          quantity: Number(ele.quantity),
        })) || [];
      setTest(formattedData);
    };

    fetchData();
  }, []);
  return (
    <Flex vertical style={{ textAlign: "center" }}>
      <h1>Hello</h1>
      <Table columns={columns} dataSource={test} />
    </Flex>
  );
};

export default HomePage;
