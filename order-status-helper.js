"use strict";

//function to check if payment was made for order.
function isPaid(order) {
    return (order.payment.status === "paid");
}

// function to check if order has been shipped or not
function hasShipped(order) {
    return (order.shipping.status === "shipped");
}

//function to get delivery message when order has been shipped
function getDeliveryMessage(order) {
    let message;
    if (hasShipped(order)) {
        message = "Order shipped. Estimated delivery:" + " " + order.shipping.estimatedDelivery + ".";
    } else {
        message = 'Order has not been shipped yet.';
    }
    return message;
}

//function to check if order needs attention
function needsAttention(order) {
    return !isPaid(order) || !hasShipped(order);
}

//function to create order summary
function createOrderSummary(order) {
    //function to sum total items ordered.
    function sumItemsOrder(order) {
        let sum = 0;
        for (let item of order.items) {
            sum += item.quantity;
        }
        return sum;
    }
    return {
        id: order.id, 
        customerName: order.customer.name, 
        paid: isPaid(order), 
        shipped: hasShipped(order), 
        itemCount: sumItemsOrder(order), 
        deliveryMessage: getDeliveryMessage(order), 
        needsAttention: needsAttention(order)
    };
}
//Sample checks
const order = {
  id: 'ORD-1001',
  customer: {
    name: 'Ava Stone',
    email: 'ava@example.com',
  },
  payment: {
    status: 'paid',
  },
  shipping: {
    status: 'shipped',
    estimatedDelivery: '2026-06-18',
  },
  items: [
    { name: 'Notebook', quantity: 2 },
    { name: 'Pen Set', quantity: 1 },
  ],
};

console.log(createOrderSummary(order));
console.log(isPaid(order));
console.log(hasShipped(order));

const pendingOrder = {
  ...order,
  payment: { status: 'unpaid' },
  shipping: { status: 'processing', estimatedDelivery: '2026-06-18' },
};
console.log(needsAttention(pendingOrder));
console.log(getDeliveryMessage(pendingOrder));