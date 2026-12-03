1. Use Route : api/v1/categories/main
2. Implementation.
   - Used GetItem method of the sideBarData for convert the retrieved data to a new route.
   - Show to the dashboard
   - the data we will get:
     - Main Category with children.
   - use slug field for product_filtering
3. Use the children information to fetch the products records.
   - Use API route:
     1. api/v1/categories/main
     2. api/v1/categories/:categorySlug
     3. api/v1/categories/:categorySlug/products/:productId/items
   - reference: D:\BMU\Bmu_Web\New_Team_Project_With_Nodejs\activity_to_do_list\1_Step_BackEnd\Api.txt
