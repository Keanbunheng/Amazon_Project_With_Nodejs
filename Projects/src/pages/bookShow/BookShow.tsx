import React, { useEffect, useState } from 'react';
import { Card, Col, Flex, Grid, message, Pagination, Row } from 'antd';
import CardComponent from './Card';
import { request } from '@/Utils/request';
import { useHomeStore } from '@/store/generalStore';

interface ProductItems {
  key: string;
  product_item_id: number;
  item_name: string;
  image: string;
  unit_price: string;
  quantity: number;
  description: string;
}
const PAGE_SIZE = 12;
const BookShow: React.FC = () => {
  const setLoading = useHomeStore((state) => state.setLoading);
  const [currentPage, setCurrentPage] = useState(1);
  const [test, setTest] = useState<ProductItems[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = {
          database: 'mysql',
          table: 'product_items',
        };
        const res = await request('fetchdatafromtable', 'GET', data);
        if (res.status != 200) {
          message.error('Error');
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
            description: ele.description,
          })) || [];
        setTest(formattedData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  // Calculate current slice of items to display
  const indexOfLastItem = currentPage * PAGE_SIZE;
  const indexOfFirstItem = indexOfLastItem - PAGE_SIZE;
  const currentList =
    test.length > 2 ? test?.slice(indexOfFirstItem, indexOfLastItem) : test;
  const handlePaginationChange = (page) => {
    setCurrentPage(page);
  };
  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   // if(index % 4 == 0){
  //   //   setData
  //   // }
  //   test?.forEach((ele, index) => {
  //     const data = [];

  //     return (
  //       <Col
  //         className="gutter-row"
  //         xs={12}
  //         sm={10}
  //         md={8}
  //         lg={6}
  //         key={ele.product_item_id}
  //         style={{ height: 260, margin: "40px 0px" }}
  //       >
  //         <CardComponent ele={ele} />
  //       </Col>
  //     );
  //   });
  // }, []);
  return (
    <Row
      gutter={{ xs: 18, sm: 18, md: 30, lg: 42 }}
      align="middle"
      justify="center"
      style={{ padding: '8px 20px' }}
    >
      {currentList?.map((ele) => {
        return (
          <Col
            className="gutter-row"
            xs={12}
            sm={10}
            md={8}
            lg={6}
            key={ele.product_item_id}
            style={{ height: 260, margin: '40px 0px' }}
          >
            <CardComponent ele={ele} />
          </Col>
        );
      })}
      <Pagination
        current={currentPage}
        pageSize={PAGE_SIZE}
        total={test?.length || 0}
        onChange={(page) => handlePaginationChange(page)}
        showSizeChanger={false}
        align="center"
      />
    </Row>
  );
};

export default BookShow;
