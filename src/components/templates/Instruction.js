function Instruction() {
  return (
    <div className="space-y-6">
      <h1 className="text-lime-600 font-bold text-xl">How to Order?</h1>
      <ul className="list-disc font-semibold">
        <li>Sign in (or create an account) and set your delivery address.</li>
        <li>Choose the restaurant you want to order from.</li>
        <li>Select your items and tap “Add to Cart”.</li>
        <li>To place your order, select “View cart” or “Checkout”.</li>
        <li>Review your order and tap “Place Order”...</li>
        <li>Track your order progress.</li>
      </ul>
    </div>
  );
}

export default Instruction;
