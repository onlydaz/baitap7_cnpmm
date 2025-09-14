import React, { useState } from "react";
import CartItem from "./CartItem";
import Button from "./Button";
import Input from "./Input";
import Card from "./Card";

export default function Cart({ 
  showPrice = false,
  currency = "VND",
  onItemsChange,
  className = ""
}) {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [error, setError] = useState("");

  const addItem = () => {
    if (!newItem.trim()) {
      setError("Vui lòng nhập tên sản phẩm");
      return;
    }
    
    if (showPrice && (!newItemPrice || isNaN(newItemPrice) || parseFloat(newItemPrice) <= 0)) {
      setError("Vui lòng nhập giá sản phẩm hợp lệ");
      return;
    }

    setError("");
    const item = {
      id: Date.now(),
      name: newItem.trim(),
      quantity: 1,
      price: showPrice ? parseFloat(newItemPrice) : 0,
    };
    
    const newItems = [...items, item];
    setItems(newItems);
    setNewItem("");
    setNewItemPrice("");
    
    if (onItemsChange) {
      onItemsChange(newItems);
    }
  };

  const updateItem = (id, quantity) => {
    if (quantity <= 0) {
      const newItems = items.filter((i) => i.id !== id);
      setItems(newItems);
      if (onItemsChange) {
        onItemsChange(newItems);
      }
    } else {
      const newItems = items.map((i) => (i.id === id ? { ...i, quantity } : i));
      setItems(newItems);
      if (onItemsChange) {
        onItemsChange(newItems);
      }
    }
  };

  const removeItem = (id) => {
    const newItems = items.filter((i) => i.id !== id);
    setItems(newItems);
    if (onItemsChange) {
      onItemsChange(newItems);
    }
  };

  const clearCart = () => {
    setItems([]);
    if (onItemsChange) {
      onItemsChange([]);
    }
  };

  const getTotalPrice = () => {
    if (!showPrice) return 0;
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <Card className={`max-w-2xl mx-auto ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Giỏ hàng</h2>
        {items.length > 0 && (
          <Button onClick={clearCart} variant="outline" size="small">
            Xóa tất cả
          </Button>
        )}
      </div>

      {/* Add Item Form */}
      <Card variant="primary" padding="medium" className="mb-6">
        <h3 className="text-lg font-medium mb-4">Thêm sản phẩm</h3>
        <div className="space-y-4">
          <Input 
            value={newItem} 
            onChange={(e) => setNewItem(e.target.value)} 
            placeholder="Tên sản phẩm"
            label="Tên sản phẩm"
            error={error && !newItem.trim() ? error : false}
          />
          {showPrice && (
            <Input 
              value={newItemPrice} 
              onChange={(e) => setNewItemPrice(e.target.value)} 
              placeholder="Giá sản phẩm"
              label="Giá sản phẩm"
              type="number"
              error={error && newItem.trim() && (!newItemPrice || isNaN(newItemPrice) || parseFloat(newItemPrice) <= 0) ? error : false}
            />
          )}
          <Button onClick={addItem} className="w-full">
            Thêm vào giỏ
          </Button>
        </div>
      </Card>

      {/* Cart Items */}
      <div className="space-y-2">
        {items.length === 0 ? (
          <Card variant="default" padding="large" className="text-center">
            <p className="text-gray-500">Giỏ hàng trống</p>
          </Card>
        ) : (
          items.map((item) => (
            <CartItem 
              key={item.id} 
              item={item} 
              onUpdate={updateItem} 
              onRemove={removeItem}
              showPrice={showPrice}
              price={item.price}
              currency={currency}
            />
          ))
        )}
      </div>

      {/* Cart Summary */}
      {items.length > 0 && (
        <Card variant="success" padding="medium" className="mt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Tổng số sản phẩm: {getTotalItems()}</p>
              {showPrice && (
                <p className="text-lg font-bold text-green-600">
                  Tổng tiền: {getTotalPrice().toLocaleString()} {currency}
                </p>
              )}
            </div>
            <Button variant="success" size="large">
              Thanh toán
            </Button>
          </div>
        </Card>
      )}
    </Card>
  );
}
