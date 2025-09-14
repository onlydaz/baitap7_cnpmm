import React from "react";
import Button from "./Button";

export default function CartItem({ 
  item, 
  onUpdate, 
  onRemove, 
  showPrice = false,
  price = 0,
  currency = "VND",
  className = ""
}) {
  const totalPrice = showPrice ? (item.quantity * price).toLocaleString() : null;

  return (
    <div className={`flex justify-between items-center border border-gray-200 p-4 rounded-lg mb-3 bg-white shadow-sm hover:shadow-md transition-shadow ${className}`}>
      <div className="flex-1">
        <h3 className="font-medium text-gray-900">{item.name}</h3>
        <div className="flex items-center gap-4 mt-1">
          <span className="text-sm text-gray-600">
            Số lượng: {item.quantity}
          </span>
          {showPrice && (
            <span className="text-sm font-medium text-green-600">
              {totalPrice} {currency}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border border-gray-300 rounded">
          <Button 
            onClick={() => onUpdate(item.id, item.quantity - 1)}
            variant="ghost"
            size="small"
            className="!px-2 !py-1 !min-w-0"
          >
            -
          </Button>
          <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
            {item.quantity}
          </span>
          <Button 
            onClick={() => onUpdate(item.id, item.quantity + 1)}
            variant="ghost"
            size="small"
            className="!px-2 !py-1 !min-w-0"
          >
            +
          </Button>
        </div>
        <Button 
          onClick={() => onRemove(item.id)}
          variant="danger"
          size="small"
          className="!px-2 !py-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
