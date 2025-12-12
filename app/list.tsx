import React from 'react';
import { ListScreen } from '../screens/ListScreen';

export default function ListPage() {
  return (
    <ListScreen
      title="My Items"
      endpoint="/api/items"
      searchPlaceholder="Search items..."
      onItemPress={(item) => console.log('Selected item:', item)}
      onAddPress={() => console.log('Add new item')}
      emptyMessage="No items found. Add your first item to get started!"
      showSearch={true}
      showAddButton={true}
    />
  );
}
