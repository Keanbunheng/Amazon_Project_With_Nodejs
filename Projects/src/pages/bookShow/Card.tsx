import React, { useEffect, useState } from "react";
import { Button, Card, Flex } from "antd";
import config from "@/Utils/config";

const { Meta } = Card;
interface CardComponentProps {
  ele: {
    item_name: string;
    unit_price: string;
    product_id: number;
    quantity: number;
    image: string;
    description: string;
  };
}

const CardComponent: React.FC<CardComponentProps> = ({ ele }) => {
  const [image, setImage] = useState([]);
  useEffect(() => {
    if (ele && ele.image) {
      if (typeof ele.image === "string" && ele.image.includes("[")) {
        try {
          const imagesArray = JSON.parse(ele.image);
          setImage(imagesArray);
        } catch (error) {
          console.error("Failed to parse images JSON:", error);
        }
      } else if (Array.isArray(ele.image)) {
        setImage(ele.image);
      } else {
        setImage([ele.image]);
      }
    }
  }, [ele]);

  return (
    <Card
      hoverable
      variant="borderless"
      style={{ width: "100%", textAlign: "center" }}
      cover={
        Array.isArray(image) && image.length > 0 ? (
          image.map((e, index) => (
            <img
              key={index}
              draggable={false}
              alt={ele.item_name}
              src={e.includes("http") ? e : config.image_path + e}
              style={{ height: 140, objectFit: "cover" }}
            />
          ))
        ) : (
          <img
            draggable={false}
            alt={ele.item_name}
            src={ele.image}
            style={{ height: 140 }}
          />
        )
      }
    >
      <Flex style={{ height: 100 }}>
        {/* Desc */}
        <Flex vertical>
          <p>{ele.description}</p>
          <Flex style={{ marginTop: 16 }} justify="space-between">
            <p>price: {ele.unit_price}</p>
            <Button type="primary">Add To Card</Button>
          </Flex>
        </Flex>
      </Flex>
    </Card>
  );
};

export default CardComponent;
